const sanitizeHtml = require('sanitize-html');

const RICH = new Set(['content', 'details']);
const richOpts = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'h1', 'h2', 'figure', 'figcaption']),
  allowedAttributes: { a: ['href', 'target', 'rel'], img: ['src', 'alt'] },
  allowedSchemes: ['http', 'https', 'mailto'],
};

function clean(value, key) {
  if (typeof value === 'string') {
    return RICH.has(key)
      ? sanitizeHtml(value, richOpts)
      : sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} }).replace(/&amp;/g, '&').trim();
  }
  if (Array.isArray(value)) return value.map((v) => clean(v, key));
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (k.startsWith('$') || k.includes('.')) continue; // NoSQL operator injection
      out[k] = clean(v, k);
    }
    return out;
  }
  return value;
}

/** Strips HTML + Mongo operators from request bodies and drops $-keys from query. */
module.exports = (req, _res, next) => {
  if (req.body && typeof req.body === 'object') req.body = clean(req.body);
  for (const k of Object.keys(req.query || {})) {
    if (typeof req.query[k] === 'object') delete req.query[k];
  }
  next();
};
