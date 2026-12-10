const express = require('express');
const crypto = require('crypto');
const rateLimit = require('express-rate-limit');
const PDFDocument = require('pdfkit');
const path = require('path');
const fs = require('fs');
const M = require('../models');
const mail = require('../utils/mail');
const { publicUpload, persist } = require('../middleware/upload');

const router = express.Router();
const wrap = (fn) => fn; // Express 5 forwards async errors

const livePost = () => ({
  $or: [{ status: 'published' }, { status: 'scheduled', publishAt: { $lte: new Date() } }],
});

router.get('/profile', async (_req, res) => res.json((await M.Profile.findOne()) || {}));

router.get('/projects', async (req, res) => {
  const q = { published: true };
  if (req.query.category) q.category = String(req.query.category);
  if (req.query.featured === 'true') q.featured = true;
  res.json(await M.Project.find(q).sort({ order: 1, completedAt: -1 }));
});
router.get('/projects/:slug', async (req, res) => {
  const project = await M.Project.findOne({ slug: req.params.slug, published: true });
  if (!project) return res.status(404).json({ message: 'Project not found' });
  const related = await M.Project.find({
    published: true,
    _id: { $ne: project._id },
    $or: [{ category: project.category }, { technologies: { $in: project.technologies } }],
  }).limit(3);
  res.json({ project, related });
});

router.get('/services', async (_req, res) => res.json(await M.Service.find({ published: true }).sort({ order: 1 })));
router.get('/services/:slug', async (req, res) => {
  const s = await M.Service.findOne({ slug: req.params.slug, published: true });
  s ? res.json(s) : res.status(404).json({ message: 'Service not found' });
});

router.get('/skills', async (_req, res) => res.json(await M.Skill.find().sort({ group: 1, order: 1 })));
router.get('/experience', async (_req, res) => res.json(await M.Experience.find().sort({ current: -1, startDate: -1 })));
router.get('/education', async (_req, res) => res.json(await M.Education.find().sort({ endYear: -1 })));
router.get('/certifications', async (_req, res) => res.json(await M.Certification.find().sort({ issueDate: -1 })));
router.get('/packages', async (_req, res) => res.json(await M.Package.find({ published: true }).sort({ order: 1 })));
router.get('/testimonials', async (_req, res) =>
  res.json(await M.Testimonial.find({ status: 'approved' }).sort({ createdAt: -1 }))
);

// ----- spam protection -----
const formLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: true, legacyHeaders: false,
  message: { message: 'Too many submissions, please try again later.' } });
/** Honeypot field `website` must be empty; `ts` (form render time) must be >= 3s old. */
const antiSpam = (req, res, next) => {
  const { website, ts } = req.body || {};
  if (website) return res.status(201).json({ ok: true }); // silently drop bots
  if (ts && Date.now() - Number(ts) < 3000) return res.status(429).json({ message: 'Please take a moment to complete the form.' });
  next();
};

router.post('/testimonials', formLimiter, antiSpam, async (req, res) => {
  const { clientName, company, designation, rating, review, projectName } = req.body;
  const t = await M.Testimonial.create({ clientName, company, designation, rating, review, projectName, status: 'pending' });
  res.status(201).json({ ok: true, id: t._id, message: 'Thank you! Your review will appear once approved.' });
});

router.post('/enquiries/upload', formLimiter, (req, res, next) =>
  publicUpload(req, res, async (err) => {
    if (err) return next(err);
    if (!req.file) return res.status(400).json({ message: 'No file received' });
    res.status(201).json({ url: await persist(req.file) });
  })
);

router.post('/enquiries', formLimiter, antiSpam, async (req, res) => {
  const { type, name, email, phone, company, service, budget, timeline, message, attachment } = req.body;
  if (!name || !email || !message) return res.status(400).json({ message: 'Name, email and message are required' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Please enter a valid email address' });
  if (attachment && !/^\/uploads\/[a-f0-9]+\.[a-z]+$/.test(attachment)) return res.status(400).json({ message: 'Invalid attachment' });
  const doc = await M.Enquiry.create({ type, name, email, phone, company, service, budget, timeline, message, attachment, ip: req.ip });
  const to = process.env.NOTIFY_EMAIL || (await M.Profile.findOne())?.email;
  mail.send({
    to,
    replyTo: email,
    subject: `New ${doc.type} enquiry from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || '-'}\nCompany: ${company || '-'}\nService: ${service || '-'}\nBudget: ${budget || '-'}\nTimeline: ${timeline || '-'}\n\n${message}`,
  });
  mail.send({ to: email, subject: 'Thanks for getting in touch', text: `Hi ${name},\n\nThanks for your message – I'll get back to you shortly.` });
  res.status(201).json({ ok: true, message: 'Thank you! Your message has been sent.' });
});

// ----- blog -----
router.get('/posts', async (req, res) => {
  const { category, search, tag } = req.query;
  const page = Math.max(1, +req.query.page || 1);
  const limit = Math.min(24, +req.query.limit || 6);
  const and = [livePost()];
  if (category) and.push({ category: String(category) });
  if (tag) and.push({ tags: String(tag) });
  if (search) {
    const rx = new RegExp(String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    and.push({ $or: [{ title: rx }, { excerpt: rx }, { tags: rx }] });
  }
  const q = { $and: and };
  const [items, total] = await Promise.all([
    M.Post.find(q).select('-content -comments').sort({ publishAt: -1 }).skip((page - 1) * limit).limit(limit),
    M.Post.countDocuments(q),
  ]);
  res.json({ items, total, page, pages: Math.ceil(total / limit) });
});
router.get('/posts/:slug', async (req, res) => {
  const post = await M.Post.findOne({ $and: [{ slug: req.params.slug }, livePost()] });
  if (!post) return res.status(404).json({ message: 'Article not found' });
  const related = await M.Post.find({
    $and: [livePost(), { _id: { $ne: post._id } }, { $or: [{ category: post.category }, { tags: { $in: post.tags } }] }],
  }).select('-content -comments').limit(3);
  const obj = post.toObject();
  obj.comments = obj.comments.filter((c) => c.approved);
  res.json({ post: obj, related });
});
router.post('/posts/:slug/comments', formLimiter, antiSpam, async (req, res) => {
  const post = await M.Post.findOne({ $and: [{ slug: req.params.slug }, livePost()] });
  if (!post) return res.status(404).json({ message: 'Article not found' });
  if (!req.body.name || !req.body.message) return res.status(400).json({ message: 'Name and comment are required' });
  post.comments.push({ name: req.body.name, message: req.body.message });
  await post.save();
  res.status(201).json({ ok: true, message: 'Thanks! Your comment will appear after moderation.' });
});

// ----- visit tracking (privacy-friendly, unique hashed visitors per day) -----
router.post('/track', async (req, res) => {
  const day = new Date().toISOString().slice(0, 10);
  const visitor = crypto.createHash('sha256').update(`${req.ip}|${req.headers['user-agent']}|${day}`).digest('hex').slice(0, 24);
  try { await M.Visit.create({ day, visitor, path: String(req.body.path || '/').slice(0, 200) }); } catch { /* duplicate */ }
  res.status(204).end();
});

// ----- downloadable documents (uploaded file, else generated PDF) -----
router.get('/resume', async (_req, res) => {
  const p = (await M.Profile.findOne()) || {};
  if (p.resumeUrl && p.resumeUrl.startsWith('/uploads/')) {
    const file = path.join(__dirname, '..', '..', p.resumeUrl);
    if (fs.existsSync(file)) return res.download(file, `${(p.name || 'resume').replace(/\s+/g, '_')}_Resume${path.extname(file)}`);
  }
  const [exp, edu, skills, certs] = await Promise.all([
    M.Experience.find().sort({ startDate: -1 }), M.Education.find().sort({ endYear: -1 }),
    M.Skill.find().sort({ group: 1, order: 1 }), M.Certification.find().sort({ issueDate: -1 }),
  ]);
  const doc = new PDFDocument({ margin: 50, info: { Title: `${p.name} – Resume` } });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${(p.name || 'resume').replace(/\s+/g, '_')}_Resume.pdf"`);
  doc.pipe(res);
  const h = (t) => doc.moveDown(0.8).fontSize(13).fillColor('#1d4ed8').text(t.toUpperCase()).moveDown(0.2).fillColor('#111');
  doc.fontSize(24).fillColor('#111').text(p.name || '');
  doc.fontSize(12).fillColor('#555').text(p.title || '');
  doc.fontSize(10).text([p.email, p.phone, p.location].filter(Boolean).join('  •  '));
  h('Summary'); doc.fontSize(10).text(p.intro || '');
  h('Experience');
  exp.forEach((e) => {
    const f = (d) => (d ? d.toISOString().slice(0, 7) : '');
    doc.fontSize(11).font('Helvetica-Bold').text(`${e.title} – ${e.company}`).font('Helvetica').fontSize(9).fillColor('#555')
      .text(`${f(e.startDate)} – ${e.current ? 'Present' : f(e.endDate)}  |  ${e.location || ''}`).fillColor('#111').fontSize(10);
    [...e.responsibilities, ...e.achievements].forEach((r) => doc.text(`• ${r}`, { indent: 8 }));
    doc.moveDown(0.4);
  });
  h('Education'); edu.forEach((e) => doc.fontSize(10).text(`${e.degree}, ${e.institution} (${e.startYear || ''}–${e.endYear || ''})`));
  h('Skills');
  ['Developer', 'Designer'].forEach((g) => doc.fontSize(10).text(`${g}: ${skills.filter((s) => s.group === g).map((s) => s.name).join(', ')}`));
  if (certs.length) { h('Certifications'); certs.forEach((c) => doc.fontSize(10).text(`${c.title} – ${c.issuer || ''}`)); }
  doc.end();
});

router.get('/brochure', async (_req, res) => {
  const p = (await M.Profile.findOne()) || {};
  if (p.brochureUrl && p.brochureUrl.startsWith('/uploads/')) {
    const file = path.join(__dirname, '..', '..', p.brochureUrl);
    if (fs.existsSync(file)) return res.download(file, `Service_Brochure${path.extname(file)}`);
  }
  const [services, packages] = await Promise.all([M.Service.find({ published: true }).sort({ order: 1 }), M.Package.find({ published: true }).sort({ order: 1 })]);
  const doc = new PDFDocument({ margin: 50 });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="Service_Brochure.pdf"');
  doc.pipe(res);
  doc.fontSize(26).text(`${p.name || ''} – Services`).fontSize(12).fillColor('#555').text(p.title || '').moveDown();
  services.forEach((s) => {
    doc.fillColor('#111').fontSize(13).font('Helvetica-Bold').text(s.title).font('Helvetica').fontSize(10).fillColor('#444').text(s.description || '');
    if (s.deliverables?.length) doc.text(`Includes: ${s.deliverables.join(', ')}`);
    doc.moveDown(0.6);
  });
  doc.addPage().fontSize(20).fillColor('#111').text('Packages').moveDown();
  packages.forEach((k) => {
    doc.fontSize(14).font('Helvetica-Bold').text(`${k.name} – ${k.currency} ${k.price}`).font('Helvetica').fontSize(10);
    k.features.forEach((f) => doc.text(`• ${f}`, { indent: 8 }));
    doc.moveDown();
  });
  doc.moveDown().fontSize(11).text(`Contact: ${[p.email, p.phone].filter(Boolean).join('  •  ')}`);
  doc.end();
});

module.exports = router;
