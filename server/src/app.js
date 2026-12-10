const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const path = require('path');
const sanitize = require('./middleware/sanitize');
const { notFound, errorHandler } = require('./middleware/errors');
const M = require('./models');

const app = express();
app.set('trust proxy', 1);
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: (process.env.CLIENT_URL || 'http://localhost:4200').split(',') }));
app.use(compression());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json({ limit: '1mb' }));
app.use(sanitize);
app.use('/api', rateLimit({ windowMs: 60 * 1000, limit: 300, standardHeaders: true, legacyHeaders: false }));

app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads'), {
  maxAge: '30d',
  setHeaders: (res) => res.setHeader('X-Content-Type-Options', 'nosniff'),
}));

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api', require('./routes/public'));

// --- SEO ---
const site = () => (process.env.CLIENT_URL || 'http://localhost:4200').split(',')[0];
app.get('/robots.txt', (_req, res) =>
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${site()}/sitemap.xml\n`));
app.get('/sitemap.xml', async (_req, res) => {
  const base = site();
  const staticPaths = ['', '/about', '/skills', '/services', '/portfolio', '/experience', '/education', '/certifications',
    '/testimonials', '/pricing', '/blog', '/contact', '/hire-me', '/resume', '/privacy-policy', '/terms'];
  const [projects, services, posts] = await Promise.all([
    M.Project.find({ published: true }).select('slug updatedAt'),
    M.Service.find({ published: true }).select('slug updatedAt'),
    M.Post.find({ status: 'published' }).select('slug updatedAt'),
  ]);
  const url = (loc, d) => `<url><loc>${base}${loc}</loc>${d ? `<lastmod>${d.toISOString()}</lastmod>` : ''}</url>`;
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` +
    staticPaths.map((p) => url(p)).join('') +
    projects.map((p) => url(`/portfolio/${p.slug}`, p.updatedAt)).join('') +
    services.map((p) => url(`/services/${p.slug}`, p.updatedAt)).join('') +
    posts.map((p) => url(`/blog/${p.slug}`, p.updatedAt)).join('') + '</urlset>';
  res.type('application/xml').send(xml);
});

app.use(notFound);
app.use(errorHandler);
module.exports = app;
