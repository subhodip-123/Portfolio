const express = require('express');
const M = require('../models');
const { protect, restrictTo } = require('../middleware/auth');
const { adminUpload, persist } = require('../middleware/upload');
const mail = require('../utils/mail');

const router = express.Router();
router.use(protect);

// never let clients overwrite system fields (stale __v causes VersionError)
const stripSystem = (b) => { for (const k of ['_id', '__v', 'createdAt', 'updatedAt']) delete b[k]; return b; };

/** Generic CRUD for a model. */
function crud(path, Model, { sort = { createdAt: -1 }, idField = '_id' } = {}) {
  const r = express.Router();
  r.get('/', async (req, res) => res.json(await Model.find().sort(sort).limit(1000)));
  r.get('/:id', async (req, res) => {
    const doc = await Model.findById(req.params.id);
    doc ? res.json(doc) : res.status(404).json({ message: 'Not found' });
  });
  r.post('/', async (req, res) => res.status(201).json(await Model.create(req.body)));
  r.put('/:id', async (req, res) => {
    const doc = await Model.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Not found' });
    stripSystem(req.body);
    doc.set(req.body);
    await doc.save(); // runs slug / reading-time hooks
    res.json(doc);
  });
  r.delete('/:id', async (req, res) => {
    const doc = await Model.findByIdAndDelete(req.params.id);
    doc ? res.json({ ok: true }) : res.status(404).json({ message: 'Not found' });
  });
  router.use(`/${path}`, r);
}

crud('projects', M.Project, { sort: { order: 1, completedAt: -1 } });
crud('services', M.Service, { sort: { order: 1 } });
crud('skills', M.Skill, { sort: { group: 1, order: 1 } });
crud('experience', M.Experience, { sort: { startDate: -1 } });
crud('education', M.Education, { sort: { endYear: -1 } });
crud('certifications', M.Certification, { sort: { issueDate: -1 } });
crud('testimonials', M.Testimonial);
crud('packages', M.Package, { sort: { order: 1 } });
crud('posts', M.Post);

// --- Profile (singleton) ---
router.get('/profile', async (_req, res) => res.json((await M.Profile.findOne()) || {}));
router.put('/profile', async (req, res) => {
  const doc = (await M.Profile.findOne()) || new M.Profile();
  stripSystem(req.body);
  doc.set(req.body);
  await doc.save();
  res.json(doc);
});

// --- Uploads ---
router.post('/upload', (req, res, next) =>
  adminUpload(req, res, async (err) => {
    if (err) return next(err);
    if (!req.file) return res.status(400).json({ message: 'No file received' });
    res.status(201).json({ url: await persist(req.file) });
  })
);

// --- Enquiries ---
const enq = express.Router();
enq.get('/', async (req, res) => {
  const q = {};
  if (req.query.status) q.status = String(req.query.status);
  res.json(await M.Enquiry.find(q).sort({ createdAt: -1 }).limit(1000));
});
enq.get('/export.csv', async (_req, res) => {
  const rows = await M.Enquiry.find().sort({ createdAt: -1 });
  const cols = ['createdAt', 'type', 'status', 'name', 'email', 'phone', 'company', 'service', 'budget', 'timeline', 'message'];
  // Prefix formula-leading chars to prevent CSV/Excel formula injection
  const esc = (v) => {
    let s = v instanceof Date ? v.toISOString() : String(v ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
  };
  const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n');
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename="enquiries.csv"');
  res.send(csv);
});
enq.put('/:id', async (req, res) => {
  const allowed = {};
  if (req.body.status) allowed.status = req.body.status;
  const doc = await M.Enquiry.findByIdAndUpdate(req.params.id, allowed, { new: true, runValidators: true });
  doc ? res.json(doc) : res.status(404).json({ message: 'Not found' });
});
enq.post('/:id/notes', async (req, res) => {
  const doc = await M.Enquiry.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Not found' });
  doc.notes.push({ text: req.body.text });
  await doc.save();
  res.json(doc);
});
enq.post('/:id/reply', async (req, res) => {
  const doc = await M.Enquiry.findById(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Not found' });
  const { subject, body } = req.body;
  if (!subject || !body) return res.status(400).json({ message: 'Subject and message are required' });
  const sent = await mail.send({ to: doc.email, subject, text: body });
  doc.replies.push({ subject, body, sent });
  if (doc.status === 'new' || doc.status === 'in-progress') doc.status = 'replied';
  await doc.save();
  res.json({ enquiry: doc, emailSent: sent });
});
enq.delete('/:id', restrictTo('admin'), async (req, res) => {
  await M.Enquiry.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});
router.use('/enquiries', enq);

// --- Blog comment moderation ---
router.put('/posts/:id/comments/:cid', async (req, res) => {
  const post = await M.Post.findById(req.params.id);
  const c = post?.comments.id(req.params.cid);
  if (!c) return res.status(404).json({ message: 'Not found' });
  c.approved = !!req.body.approved;
  await post.save();
  res.json(post);
});

// --- Dashboard stats ---
router.get('/stats', async (_req, res) => {
  const monthStart = new Date();
  monthStart.setDate(1);
  const day = monthStart.toISOString().slice(0, 10);
  const [projects, publishedProjects, services, enquiries, newEnquiries, testimonials, pendingTestimonials, posts, visitors] =
    await Promise.all([
      M.Project.countDocuments(),
      M.Project.countDocuments({ published: true }),
      M.Service.countDocuments(),
      M.Enquiry.countDocuments(),
      M.Enquiry.countDocuments({ status: 'new' }),
      M.Testimonial.countDocuments(),
      M.Testimonial.countDocuments({ status: 'pending' }),
      M.Post.countDocuments(),
      M.Visit.countDocuments({ day: { $gte: day } }),
    ]);
  res.json({ projects, publishedProjects, services, enquiries, newEnquiries, testimonials, pendingTestimonials, posts, monthlyVisitors: visitors });
});

// --- Account ---
router.post('/change-password', async (req, res) => {
  const user = await M.User.findById(req.user._id).select('+password');
  const { currentPassword, newPassword } = req.body;
  if (!(await user.verify(currentPassword || ''))) return res.status(400).json({ message: 'Current password is incorrect' });
  if (!newPassword || newPassword.length < 10) return res.status(400).json({ message: 'New password must be at least 10 characters' });
  user.password = newPassword;
  await user.save();
  res.json({ ok: true });
});

module.exports = router;
