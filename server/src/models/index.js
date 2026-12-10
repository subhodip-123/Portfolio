const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { Schema, model } = mongoose;

const slugify = (s) =>
  String(s || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** Adds a unique slug generated from `source` when missing. */
function withSlug(schema, source = 'title') {
  schema.add({ slug: { type: String, unique: true, index: true } });
  schema.pre('validate', async function () {
    if (!this.slug) this.slug = slugify(this[source]);
    if (this.isModified('slug') || this.isNew) {
      let base = slugify(this.slug) || 'item';
      let candidate = base;
      let n = 1;
      while (await this.constructor.exists({ slug: candidate, _id: { $ne: this._id } })) {
        candidate = `${base}-${++n}`;
      }
      this.slug = candidate;
    }
  });
}

const opts = { timestamps: true };

// ---- Auth -----------------------------------------------------------
const userSchema = new Schema(
  {
    name: { type: String, default: 'Admin' },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ['admin', 'editor'], default: 'admin' },
  },
  opts
);
userSchema.pre('save', async function () {
  if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 12);
});
userSchema.methods.verify = function (plain) {
  return bcrypt.compare(plain, this.password);
};

// ---- Profile (singleton) --------------------------------------------
const profileSchema = new Schema(
  {
    name: String,
    brand: String,
    title: String,
    heroRoles: [String],
    tagline: String,
    intro: String,
    bio: [String],
    photo: String,
    email: String,
    phone: String,
    whatsapp: String,
    location: String,
    mapEmbedUrl: String,
    calendlyUrl: String,
    gaId: String,
    availability: { available: { type: Boolean, default: true }, text: String },
    socials: [{ name: String, url: String, icon: String }],
    resumeUrl: String,
    brochureUrl: String,
    stats: {
      yearsExperience: Number,
      projectsCompleted: Number,
      happyClients: Number,
      technologies: Number,
    },
    philosophy: String,
    objectives: String,
    interests: [String],
    journey: [{ year: String, title: String, text: String }],
  },
  opts
);

// ---- Content ---------------------------------------------------------
const projectSchema = new Schema(
  {
    title: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Website Design',
        'Web Development',
        'UI/UX Design',
        'Mobile App Design',
        'E-commerce',
        'Landing Pages',
        'Dashboard Design',
        'Branding',
        'Graphic Design',
      ],
    },
    shortDescription: String,
    thumbnail: String,
    images: [String],
    technologies: [String],
    completedAt: Date,
    client: String,
    liveUrl: String,
    githubUrl: String,
    overview: String,
    objectives: [String],
    requirements: [String],
    process: [String],
    challenges: [{ challenge: String, solution: String }],
    results: [String],
    published: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  opts
);
withSlug(projectSchema);
projectSchema.index({ published: 1, category: 1, completedAt: -1 });

const serviceSchema = new Schema(
  {
    title: { type: String, required: true },
    icon: { type: String, default: 'bi-code-slash' },
    iconImage: String,
    description: String,
    details: String,
    deliverables: [String],
    startingPrice: String,
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  opts
);
withSlug(serviceSchema);

const skillSchema = new Schema(
  {
    name: { type: String, required: true },
    group: { type: String, enum: ['Developer', 'Designer'], default: 'Developer' },
    icon: String,
    level: { type: Number, min: 0, max: 100, default: 70 },
    showLevel: { type: Boolean, default: true },
    years: Number,
    order: { type: Number, default: 0 },
  },
  opts
);

const experienceSchema = new Schema(
  {
    company: { type: String, required: true },
    title: { type: String, required: true },
    employmentType: { type: String, default: 'Full-time' },
    startDate: { type: Date, required: true },
    endDate: Date,
    current: { type: Boolean, default: false },
    location: String,
    responsibilities: [String],
    achievements: [String],
    technologies: [String],
  },
  opts
);

const educationSchema = new Schema(
  {
    degree: { type: String, required: true },
    institution: { type: String, required: true },
    startYear: Number,
    endYear: Number,
    description: String,
  },
  opts
);

const certificationSchema = new Schema(
  {
    title: { type: String, required: true },
    issuer: String,
    issueDate: Date,
    image: String,
    verifyUrl: String,
  },
  opts
);

const testimonialSchema = new Schema(
  {
    clientName: { type: String, required: true },
    company: String,
    designation: String,
    image: String,
    rating: { type: Number, min: 1, max: 5, default: 5 },
    review: { type: String, required: true },
    projectName: String,
    status: { type: String, enum: ['pending', 'approved', 'hidden'], default: 'approved' },
  },
  opts
);

const packageSchema = new Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, default: 0 },
    currency: { type: String, default: 'USD' },
    description: String,
    features: [String],
    popular: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  opts
);

const postSchema = new Schema(
  {
    title: { type: String, required: true },
    excerpt: String,
    content: { type: String, default: '' },
    category: {
      type: String,
      enum: [
        'Web Development',
        'UI/UX Design',
        'Frontend Development',
        'Technology',
        'Freelancing',
        'Design Inspiration',
        'Tutorials',
      ],
      default: 'Web Development',
    },
    tags: [String],
    featuredImage: String,
    authorName: String,
    authorBio: String,
    status: { type: String, enum: ['draft', 'published', 'scheduled'], default: 'draft' },
    publishAt: Date,
    readingTime: Number,
    seoTitle: String,
    seoDescription: String,
    comments: [
      {
        name: String,
        message: String,
        approved: { type: Boolean, default: false },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  opts
);
withSlug(postSchema);
postSchema.pre('save', function () {
  const words = String(this.content || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  this.readingTime = Math.max(1, Math.ceil(words / 220));
  if (this.status === 'published' && !this.publishAt) this.publishAt = new Date();
});
postSchema.index({ status: 1, publishAt: -1 });
postSchema.index({ title: 'text', excerpt: 'text', content: 'text' });

const enquirySchema = new Schema(
  {
    type: { type: String, enum: ['contact', 'hire', 'proposal', 'onboarding'], default: 'contact' },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
    company: String,
    service: String,
    budget: String,
    timeline: String,
    message: { type: String, required: true },
    attachment: String,
    status: { type: String, enum: ['new', 'in-progress', 'replied', 'closed', 'spam'], default: 'new' },
    notes: [{ text: String, createdAt: { type: Date, default: Date.now } }],
    replies: [{ subject: String, body: String, sent: Boolean, createdAt: { type: Date, default: Date.now } }],
    ip: String,
  },
  opts
);
enquirySchema.index({ status: 1, createdAt: -1 });

const visitSchema = new Schema({
  day: { type: String, index: true }, // YYYY-MM-DD
  visitor: String, // hashed ip+ua
  path: String,
});
visitSchema.index({ day: 1, visitor: 1 }, { unique: true });

module.exports = {
  slugify,
  User: model('User', userSchema),
  Profile: model('Profile', profileSchema),
  Project: model('Project', projectSchema),
  Service: model('Service', serviceSchema),
  Skill: model('Skill', skillSchema),
  Experience: model('Experience', experienceSchema),
  Education: model('Education', educationSchema),
  Certification: model('Certification', certificationSchema),
  Testimonial: model('Testimonial', testimonialSchema),
  Package: model('Package', packageSchema),
  Post: model('Post', postSchema),
  Enquiry: model('Enquiry', enquirySchema),
  Visit: model('Visit', visitSchema),
};
