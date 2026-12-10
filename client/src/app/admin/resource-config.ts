export type FieldType = 'text' | 'textarea' | 'rich' | 'number' | 'bool' | 'date' | 'datetime' | 'select' | 'list' | 'image' | 'images' | 'pairs';
export interface Field { key: string; label: string; type: FieldType; options?: string[]; required?: boolean; help?: string; wide?: boolean; }
export interface ResourceConfig {
  title: string; singular: string; endpoint: string; columns: { key: string; label: string; type?: 'bool' | 'date' | 'image' | 'badge' }[];
  fields: Field[]; quick?: { label: string; patch: any; when?: (i: any) => boolean }[]; defaults?: any;
}

const CATEGORIES = ['Website Design', 'Web Development', 'UI/UX Design', 'Mobile App Design', 'E-commerce', 'Landing Pages', 'Dashboard Design', 'Branding', 'Graphic Design'];
const BLOG_CATS = ['Web Development', 'UI/UX Design', 'Frontend Development', 'Technology', 'Freelancing', 'Design Inspiration', 'Tutorials'];

export const RESOURCES: Record<string, ResourceConfig> = {
  projects: {
    title: 'Projects', singular: 'project', endpoint: 'projects',
    columns: [{ key: 'thumbnail', label: '', type: 'image' }, { key: 'title', label: 'Title' }, { key: 'category', label: 'Category' }, { key: 'completedAt', label: 'Completed', type: 'date' }, { key: 'published', label: 'Published', type: 'bool' }, { key: 'featured', label: 'Featured', type: 'bool' }],
    quick: [{ label: 'Unpublish', patch: { published: false }, when: (i) => i.published }, { label: 'Publish', patch: { published: true }, when: (i) => !i.published }],
    defaults: { published: true, featured: false, order: 0, category: 'Web Development' },
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true }, { key: 'category', label: 'Category', type: 'select', options: CATEGORIES, required: true },
      { key: 'shortDescription', label: 'Short description', type: 'textarea', wide: true }, { key: 'thumbnail', label: 'Thumbnail', type: 'image' },
      { key: 'images', label: 'Screenshots (gallery)', type: 'images', wide: true }, { key: 'technologies', label: 'Technologies', type: 'list', help: 'One per line' },
      { key: 'completedAt', label: 'Completion date', type: 'date' }, { key: 'client', label: 'Client', type: 'text' },
      { key: 'liveUrl', label: 'Live demo URL', type: 'text' }, { key: 'githubUrl', label: 'GitHub URL', type: 'text' },
      { key: 'overview', label: 'Overview', type: 'textarea', wide: true }, { key: 'objectives', label: 'Objectives', type: 'list', help: 'One per line' },
      { key: 'requirements', label: 'Client requirements', type: 'list', help: 'One per line' }, { key: 'process', label: 'Design process steps', type: 'list', help: 'One per line' },
      { key: 'challenges', label: 'Challenges & solutions', type: 'pairs', help: 'One per line: challenge || solution', wide: true },
      { key: 'results', label: 'Final results', type: 'list', help: 'One per line' }, { key: 'order', label: 'Sort order', type: 'number' },
      { key: 'published', label: 'Published', type: 'bool' }, { key: 'featured', label: 'Featured', type: 'bool' },
    ],
  },
  services: {
    title: 'Services', singular: 'service', endpoint: 'services',
    columns: [{ key: 'title', label: 'Title' }, { key: 'startingPrice', label: 'Pricing' }, { key: 'order', label: 'Order' }, { key: 'published', label: 'Published', type: 'bool' }],
    quick: [{ label: 'Hide', patch: { published: false }, when: (i) => i.published }, { label: 'Show', patch: { published: true }, when: (i) => !i.published }],
    defaults: { published: true, icon: 'bi-code-slash', order: 0 },
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true }, { key: 'icon', label: 'Icon (Bootstrap Icons class)', type: 'text', help: 'e.g. bi-code-slash — see icons.getbootstrap.com' },
      { key: 'iconImage', label: 'Custom icon upload (optional)', type: 'image' }, { key: 'startingPrice', label: 'Pricing text', type: 'text', help: 'e.g. From $600' },
      { key: 'description', label: 'Short description', type: 'textarea', wide: true }, { key: 'details', label: 'Detailed description (HTML allowed)', type: 'rich', wide: true },
      { key: 'deliverables', label: 'Key deliverables', type: 'list', help: 'One per line' }, { key: 'order', label: 'Sort order', type: 'number' }, { key: 'published', label: 'Published', type: 'bool' },
    ],
  },
  skills: {
    title: 'Skills', singular: 'skill', endpoint: 'skills',
    columns: [{ key: 'name', label: 'Name' }, { key: 'group', label: 'Category' }, { key: 'level', label: 'Level %' }, { key: 'years', label: 'Years' }, { key: 'showLevel', label: 'Show level', type: 'bool' }],
    defaults: { group: 'Developer', level: 70, showLevel: true, order: 0 },
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true }, { key: 'group', label: 'Category', type: 'select', options: ['Developer', 'Designer'] },
      { key: 'level', label: 'Proficiency (self-assessed, 0–100)', type: 'number' }, { key: 'showLevel', label: 'Display proficiency publicly', type: 'bool', help: 'Turn off to show only years of experience' },
      { key: 'years', label: 'Years of experience', type: 'number' }, { key: 'icon', label: 'Icon (Bootstrap Icons class)', type: 'text' }, { key: 'order', label: 'Sort order', type: 'number' },
    ],
  },
  experience: {
    title: 'Work Experience', singular: 'role', endpoint: 'experience',
    columns: [{ key: 'title', label: 'Title' }, { key: 'company', label: 'Company' }, { key: 'startDate', label: 'Start', type: 'date' }, { key: 'current', label: 'Current', type: 'bool' }],
    defaults: { employmentType: 'Full-time', current: false },
    fields: [
      { key: 'title', label: 'Job title', type: 'text', required: true }, { key: 'company', label: 'Company', type: 'text', required: true },
      { key: 'employmentType', label: 'Employment type', type: 'select', options: ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'] }, { key: 'location', label: 'Location', type: 'text' },
      { key: 'startDate', label: 'Start date', type: 'date', required: true }, { key: 'endDate', label: 'End date', type: 'date' }, { key: 'current', label: 'Current role', type: 'bool' },
      { key: 'responsibilities', label: 'Responsibilities', type: 'list', help: 'One per line', wide: true }, { key: 'achievements', label: 'Achievements', type: 'list', help: 'One per line', wide: true },
      { key: 'technologies', label: 'Technologies', type: 'list', help: 'One per line' },
    ],
  },
  education: {
    title: 'Education', singular: 'qualification', endpoint: 'education',
    columns: [{ key: 'degree', label: 'Degree' }, { key: 'institution', label: 'Institution' }, { key: 'startYear', label: 'Start' }, { key: 'endYear', label: 'End' }],
    fields: [
      { key: 'degree', label: 'Degree / qualification', type: 'text', required: true }, { key: 'institution', label: 'Institution', type: 'text', required: true },
      { key: 'startYear', label: 'Start year', type: 'number' }, { key: 'endYear', label: 'Completion year', type: 'number' }, { key: 'description', label: 'Description', type: 'textarea', wide: true },
    ],
  },
  certifications: {
    title: 'Certifications', singular: 'certification', endpoint: 'certifications',
    columns: [{ key: 'image', label: '', type: 'image' }, { key: 'title', label: 'Title' }, { key: 'issuer', label: 'Issuer' }, { key: 'issueDate', label: 'Issued', type: 'date' }],
    fields: [
      { key: 'title', label: 'Certificate title', type: 'text', required: true }, { key: 'issuer', label: 'Issuing organisation', type: 'text' },
      { key: 'issueDate', label: 'Issue date', type: 'date' }, { key: 'verifyUrl', label: 'Verification URL', type: 'text' }, { key: 'image', label: 'Certificate image', type: 'image' },
    ],
  },
  testimonials: {
    title: 'Testimonials', singular: 'testimonial', endpoint: 'testimonials',
    columns: [{ key: 'clientName', label: 'Client' }, { key: 'company', label: 'Company' }, { key: 'rating', label: 'Rating' }, { key: 'status', label: 'Status', type: 'badge' }],
    quick: [{ label: 'Approve', patch: { status: 'approved' }, when: (i) => i.status !== 'approved' }, { label: 'Hide', patch: { status: 'hidden' }, when: (i) => i.status === 'approved' }],
    defaults: { status: 'approved', rating: 5 },
    fields: [
      { key: 'clientName', label: 'Client name', type: 'text', required: true }, { key: 'company', label: 'Company', type: 'text' }, { key: 'designation', label: 'Designation', type: 'text' },
      { key: 'projectName', label: 'Project name', type: 'text' }, { key: 'rating', label: 'Rating (1–5)', type: 'number' }, { key: 'status', label: 'Status', type: 'select', options: ['pending', 'approved', 'hidden'] },
      { key: 'image', label: 'Client photo', type: 'image' }, { key: 'review', label: 'Review', type: 'textarea', required: true, wide: true },
    ],
  },
  packages: {
    title: 'Pricing Packages', singular: 'package', endpoint: 'packages',
    columns: [{ key: 'name', label: 'Name' }, { key: 'price', label: 'Price' }, { key: 'popular', label: 'Popular', type: 'bool' }, { key: 'published', label: 'Published', type: 'bool' }],
    defaults: { currency: 'USD', published: true, order: 0 },
    fields: [
      { key: 'name', label: 'Package name', type: 'text', required: true }, { key: 'price', label: 'Price', type: 'number' }, { key: 'currency', label: 'Currency code', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea', wide: true }, { key: 'features', label: 'Deliverables', type: 'list', help: 'One per line', wide: true },
      { key: 'popular', label: 'Mark as most popular', type: 'bool' }, { key: 'published', label: 'Published', type: 'bool' }, { key: 'order', label: 'Sort order', type: 'number' },
    ],
  },
  posts: {
    title: 'Blog Posts', singular: 'post', endpoint: 'posts',
    columns: [{ key: 'featuredImage', label: '', type: 'image' }, { key: 'title', label: 'Title' }, { key: 'category', label: 'Category' }, { key: 'status', label: 'Status', type: 'badge' }, { key: 'publishAt', label: 'Publish date', type: 'date' }],
    quick: [{ label: 'Publish', patch: { status: 'published' }, when: (i) => i.status !== 'published' }, { label: 'Unpublish', patch: { status: 'draft' }, when: (i) => i.status === 'published' }],
    defaults: { status: 'draft', category: 'Web Development', authorName: '' },
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true }, { key: 'category', label: 'Category', type: 'select', options: BLOG_CATS },
      { key: 'excerpt', label: 'Excerpt', type: 'textarea', wide: true }, { key: 'featuredImage', label: 'Featured image', type: 'image' },
      { key: 'content', label: 'Content (HTML: p, h2, ul, a, img…)', type: 'rich', wide: true }, { key: 'tags', label: 'Tags', type: 'list', help: 'One per line' },
      { key: 'status', label: 'Status', type: 'select', options: ['draft', 'published', 'scheduled'], help: 'Scheduled posts go live automatically at the publish date' },
      { key: 'publishAt', label: 'Publish / schedule date & time', type: 'datetime' }, { key: 'authorName', label: 'Author', type: 'text' }, { key: 'authorBio', label: 'Author bio', type: 'text' },
      { key: 'seoTitle', label: 'SEO title', type: 'text' }, { key: 'seoDescription', label: 'SEO meta description', type: 'textarea', wide: true },
    ],
  },
};
