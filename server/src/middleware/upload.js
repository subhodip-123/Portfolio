const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const DIR = path.join(__dirname, '..', '..', 'uploads');
fs.mkdirSync(DIR, { recursive: true });

const IMAGE = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const DOCS = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/zip',
]);
const EXT = { 'application/pdf': '.pdf', 'application/msword': '.doc', 'application/zip': '.zip',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx' };

const make = (allowed, maxMb) =>
  multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: maxMb * 1024 * 1024, files: 1 },
    fileFilter: (_req, file, cb) =>
      allowed.has(file.mimetype) ? cb(null, true) : cb(new Error('Unsupported file type')),
  }).single('file');

const name = () => crypto.randomBytes(12).toString('hex');

/** Persist an upload. Images are re-encoded to WebP (strips metadata/polyglots). */
async function persist(file) {
  if (IMAGE.has(file.mimetype)) {
    const id = `${name()}.webp`;
    await sharp(file.buffer).rotate().resize({ width: 1800, withoutEnlargement: true }).webp({ quality: 82 })
      .toFile(path.join(DIR, id));
    return `/uploads/${id}`;
  }
  const id = `${name()}${EXT[file.mimetype] || '.bin'}`;
  await fs.promises.writeFile(path.join(DIR, id), file.buffer);
  return `/uploads/${id}`;
}

// Admin: images + documents (5MB images, 10MB docs handled by size limit 10)
exports.adminUpload = make(new Set([...IMAGE, ...DOCS]), 10);
// Public (enquiry attachment): documents + images, 5MB
exports.publicUpload = make(new Set([...IMAGE, ...DOCS]), 5);
exports.persist = persist;
exports.DIR = DIR;
