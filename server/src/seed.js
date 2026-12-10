// Demo content. "Alex Morgan" and all clients/companies below are fictional placeholders –
// replace everything from the admin dashboard.
const M = require('./models');

const d = (s) => new Date(s);
const proj = (n, v) => `/demo/${n}-${v}.svg`;

module.exports = async function seed({ reset = false } = {}) {
  if (reset) {
    await Promise.all(['Profile', 'Project', 'Service', 'Skill', 'Experience', 'Education', 'Certification', 'Testimonial', 'Package', 'Post', 'Enquiry'].map((k) => M[k].deleteMany({})));
  }

  await M.Profile.create({
    name: 'Alex Morgan',
    brand: 'alex.dev',
    title: 'Creative Developer & UI Designer',
    heroRoles: ['Creative Developer', 'UI/UX Designer', 'Angular Specialist', 'Freelance Partner'],
    tagline: 'I build modern, responsive, and user-friendly digital experiences that help businesses grow.',
    intro: 'Full-stack developer and interface designer crafting fast, accessible products for startups, agencies and growing brands.',
    bio: [
      'I started out designing posters and quickly fell in love with turning static layouts into living, interactive products. Today I help teams ship polished web applications end to end – from the first wireframe to the last deployment.',
      'I care about clarity, performance and accessibility. Whether it is a marketing site, an e-commerce store or an internal dashboard, my goal is the same: make it easy for people to get things done.',
    ],
    photo: '/demo/profile.svg',
    email: 'hello@example.com',
    phone: '+1 555 010 1234',
    whatsapp: '15550101234',
    location: 'Remote · Worldwide',
    mapEmbedUrl: '',
    calendlyUrl: '',
    gaId: '',
    availability: { available: true, text: 'Available for freelance projects from January' },
    socials: [
      { name: 'GitHub', url: 'https://github.com/', icon: 'bi-github' },
      { name: 'LinkedIn', url: 'https://www.linkedin.com/', icon: 'bi-linkedin' },
      { name: 'Dribbble', url: 'https://dribbble.com/', icon: 'bi-dribbble' },
      { name: 'Twitter / X', url: 'https://x.com/', icon: 'bi-twitter-x' },
    ],
    stats: { yearsExperience: 7, projectsCompleted: 64, happyClients: 41, technologies: 22 },
    philosophy: 'Great design is invisible: it removes friction, earns trust and lets the content shine. I build in small, testable steps and communicate openly at every stage.',
    objectives: 'To partner with ambitious teams on products that matter, and to keep growing as a designer-engineer who bridges the gap between visual craft and robust code.',
    interests: ['Typography', 'Photography', 'Trail running', 'Open source', 'Specialty coffee'],
    journey: [
      { year: '2017', title: 'First client project', text: 'Built a local bakery website while studying design.' },
      { year: '2019', title: 'Joined a product studio', text: 'Moved into front-end engineering and design systems.' },
      { year: '2022', title: 'Went freelance', text: 'Started working directly with startups and agencies.' },
      { year: '2025', title: 'Full-stack & CMS', text: 'Expanded into Node.js back ends and headless CMS builds.' },
    ],
  });

  const svc = (title, icon, description, deliverables, startingPrice, order) => ({ title, icon, description, deliverables, startingPrice, order, details: `<p>${description}</p><p>Every engagement starts with a short discovery call so we can agree on scope, timeline and success metrics. You get regular progress updates and a final hand-over with documentation.</p>` });
  await M.Service.create([
    svc('Website Design', 'bi-palette', 'Distinctive, conversion-focused website designs tailored to your brand.', ['Moodboard & style guide', 'Desktop + mobile mockups', 'Interactive prototype'], 'From $600', 1),
    svc('Website Development', 'bi-code-slash', 'Fast, secure, SEO-friendly websites built with modern frameworks.', ['Clean, documented code', 'CMS integration', 'Deployment & hand-over'], 'From $900', 2),
    svc('Frontend Development', 'bi-window-stack', 'Pixel-perfect Angular and React interfaces with smooth interactions.', ['Component library', 'Responsive layouts', 'Accessibility audit'], 'From $50/hr', 3),
    svc('Backend Development', 'bi-hdd-network', 'Scalable REST APIs, authentication and database design with Node.js.', ['REST API', 'JWT auth & roles', 'MongoDB schema design'], 'From $60/hr', 4),
    svc('UI/UX Design', 'bi-vector-pen', 'Research-led product design from wireframes to polished UI.', ['User flows', 'Wireframes', 'High-fidelity UI kit'], 'From $700', 5),
    svc('Responsive Website Design', 'bi-phone', 'Layouts that look and feel great on every screen size.', ['Mobile-first design', 'Tablet & desktop variants', 'Cross-browser testing'], 'From $500', 6),
    svc('PSD to HTML Conversion', 'bi-filetype-psd', 'Faithful conversion of Photoshop designs into semantic, responsive code.', ['Semantic HTML5/CSS3', 'Cross-browser support', 'Optimised assets'], 'From $150', 7),
    svc('Figma to HTML Conversion', 'bi-bezier2', 'Figma designs turned into production-ready, component-based front ends.', ['Design-token mapping', 'Responsive build', 'Developer hand-off notes'], 'From $180', 8),
    svc('Landing Page Development', 'bi-rocket-takeoff', 'High-converting landing pages built for campaigns and launches.', ['A/B-ready structure', 'Analytics setup', 'Lead-capture forms'], 'From $350', 9),
    svc('E-commerce Website Development', 'bi-bag-check', 'Online stores with product management, secure checkout and analytics.', ['Product catalogue', 'Payments integration', 'Order management'], 'From $2,000', 10),
    svc('Website Redesign', 'bi-arrow-repeat', 'Modernise an outdated site while protecting your SEO equity.', ['UX audit', 'New design & build', 'Redirect plan'], 'From $800', 11),
    svc('Website Maintenance', 'bi-tools', 'Ongoing updates, backups, monitoring and small improvements.', ['Monthly updates', 'Security & backups', 'Priority support'], 'From $80/mo', 12),
    svc('Branding & Graphic Design', 'bi-brush', 'Logos, brand identities and marketing collateral that stand out.', ['Logo suite', 'Brand guidelines', 'Social & print assets'], 'From $450', 13),
    svc('SEO Optimization', 'bi-graph-up-arrow', 'Technical and on-page SEO to help the right customers find you.', ['Technical audit', 'On-page optimisation', 'Core Web Vitals tuning'], 'From $300', 14),
  ]);

  const dev = ['HTML5:95:bi-filetype-html:7', 'CSS3:92:bi-filetype-css:7', 'JavaScript:90:bi-filetype-js:7', 'TypeScript:88:bi-braces:5', 'Angular:90:bi-triangle:5', 'React:78:bi-lightning-charge:3', 'Bootstrap:92:bi-bootstrap:6', 'Tailwind CSS:80:bi-wind:3', 'Node.js:82:bi-hexagon:5', 'Express.js:80:bi-server:5', 'MongoDB:78:bi-database:4', 'Git & GitHub:88:bi-git:7'];
  const des = ['UI Design:92:bi-layout-wtf:7', 'UX Design:85:bi-people:6', 'Figma:94:bi-figma:6', 'Adobe Photoshop:86:bi-image:8', 'Adobe Illustrator:80:bi-vector-pen:6', 'Adobe XD:75:bi-pencil-square:4', 'Wireframing:90:bi-columns-gap:6', 'Prototyping:88:bi-play-circle:5', 'Responsive Design:95:bi-tablet-landscape:7', 'Design Systems:85:bi-grid-3x3-gap:4'];
  const mk = (arr, group) => arr.map((s, i) => { const [name, level, icon, years] = s.split(':'); return { name, level: +level, icon, years: +years, group, order: i, showLevel: true }; });
  await M.Skill.create([...mk(dev, 'Developer'), ...mk(des, 'Designer')]);

  const P = (title, category, short, tech, date, extra = {}) => ({
    title, category, shortDescription: short, technologies: tech, completedAt: d(date), published: true, ...extra,
  });
  const challenge = (c, s) => ({ challenge: c, solution: s });
  const base = (n) => ({ thumbnail: proj(n, 1), images: [proj(n, 1), proj(n, 2), proj(n, 3)] });
  await M.Project.create([
    P('Nova Commerce Store', 'E-commerce', 'A fast headless storefront with live inventory, wishlists and one-page checkout.', ['Angular', 'Node.js', 'MongoDB', 'Stripe'], '2026-03-14', {
      ...base('nova-commerce'), featured: true, order: 1, client: 'Nova Home (demo)', liveUrl: 'https://example.com', githubUrl: 'https://github.com/',
      overview: 'Nova Home needed to move away from a slow template store to a performant custom storefront that could handle seasonal traffic spikes.',
      objectives: ['Cut page load below 2 seconds', 'Increase mobile conversion', 'Give the team an easy product admin'],
      requirements: ['Product variants & stock', 'Secure card payments', 'Order tracking emails', 'SEO-friendly URLs'],
      process: ['Stakeholder workshop & analytics review', 'Wireframes and clickable prototype', 'Component-driven Angular build', 'Load testing and iterative tuning'],
      challenges: [challenge('Slow product listing pages', 'Introduced server-side pagination, image CDN and aggressive caching.'), challenge('Complex variant logic', 'Modelled variants as a normalised schema with computed availability.')],
      results: ['Largest Contentful Paint reduced from 4.8s to 1.6s', 'Mobile checkout completion up 27%', 'Admins add products without developer help'],
    }),
    P('Pulse Analytics Dashboard', 'Dashboard Design', 'A real-time analytics dashboard for a SaaS team with customisable widgets.', ['Angular', 'TypeScript', 'D3', 'Figma'], '2026-01-20', {
      ...base('pulse-dashboard'), featured: true, order: 2, client: 'Pulse (demo)', liveUrl: 'https://example.com', githubUrl: 'https://github.com/',
      overview: 'Designed and built a dashboard turning dense usage data into clear, actionable views.',
      objectives: ['Simplify reporting', 'Support dark & light themes', 'Role-based views'],
      requirements: ['Drag & drop widgets', 'CSV export', 'Accessible charts'],
      process: ['User interviews', 'Information architecture', 'Design system in Figma', 'Angular implementation'],
      challenges: [challenge('Rendering thousands of data points', 'Aggregated on the server and virtualised the tables.')],
      results: ['Weekly reporting time cut by 60%', 'Adopted by all customer-success staff'],
    }),
    P('Lumen Product Landing Page', 'Landing Pages', 'A story-driven launch page with scroll animations and waitlist capture.', ['HTML5', 'SCSS', 'GSAP', 'Node.js'], '2025-11-02', {
      ...base('lumen-landing'), featured: true, order: 3, liveUrl: 'https://example.com',
      overview: 'A single-page launch site for a smart-lighting startup with an emphasis on motion and clarity.',
      objectives: ['Collect 2,000 waitlist sign-ups', 'Tell the product story in under a minute'],
      requirements: ['Scroll-triggered animation', 'Email capture', 'Lighthouse 95+'],
      process: ['Narrative workshop', 'Motion storyboard', 'Build & optimise'],
      challenges: [challenge('Heavy animations hurting performance', 'Used GPU-friendly transforms and lazy-loaded media.')],
      results: ['3,100 sign-ups in the first month', 'Lighthouse performance score of 97'],
    }),
    P('Orbit Banking App', 'Mobile App Design', 'A friendly mobile banking experience focused on budgeting and goals.', ['Figma', 'Prototyping', 'Design Systems'], '2025-09-10', {
      ...base('orbit-banking-app'), order: 4, client: 'Orbit (demo)',
      overview: 'End-to-end UX and UI for a challenger-bank mobile app, tested with real users.',
      objectives: ['Make budgeting approachable', 'Reduce onboarding drop-off'], requirements: ['Onboarding flow', 'Spending insights', 'Accessibility AA'],
      process: ['Research', 'Wireframes', 'Usability tests', 'UI kit'], challenges: [challenge('Dense financial data', 'Progressive disclosure and plain-language microcopy.')],
      results: ['Onboarding completion up 34%', 'SUS usability score 86'],
    }),
    P('Atlas Brand Identity', 'Branding', 'A complete visual identity for a logistics start-up, from logo to guidelines.', ['Illustrator', 'Photoshop', 'Figma'], '2025-06-18', {
      ...base('atlas-brand'), order: 5, client: 'Atlas Freight (demo)',
      overview: 'Built a bold, trustworthy identity that scales from truck livery to app icons.',
      objectives: ['Stand out in a crowded market', 'Create a flexible system'], requirements: ['Logo suite', 'Colour & type', 'Brand guidelines'],
      process: ['Discovery', 'Concepts', 'Refinement', 'Guidelines'], challenges: [challenge('Legibility at small sizes', 'Created a simplified mark for favicons and app icons.')],
      results: ['Brand rolled out across 40 vehicles', 'Clearer investor pitch materials'],
    }),
    P('Craft Studio Portfolio', 'Website Design', 'An editorial portfolio website for a photography and film studio.', ['Angular', 'SCSS', 'Swiper'], '2025-04-05', {
      ...base('craft-studio'), order: 6, liveUrl: 'https://example.com',
      overview: 'A minimal, image-first site where the work leads and the interface fades away.',
      objectives: ['Showcase large imagery', 'Easy enquiries'], requirements: ['Lightbox galleries', 'Contact form', 'Fast on mobile'],
      process: ['Content audit', 'Layout exploration', 'Build'], challenges: [challenge('Large image weights', 'Responsive WebP images with lazy loading.')],
      results: ['Enquiries up 45%', 'Average load time 1.2s'],
    }),
    P('Fitly Workout Tracker', 'Web Development', 'A progressive web app for logging workouts and visualising progress.', ['React', 'Express.js', 'MongoDB'], '2024-12-12', {
      ...base('fitly-app'), order: 7, githubUrl: 'https://github.com/', liveUrl: 'https://example.com',
      overview: 'Offline-capable PWA with charts, streaks and routines.',
      objectives: ['Work offline', 'Frictionless logging'], requirements: ['Auth', 'Charts', 'Sync'],
      process: ['MVP scoping', 'API design', 'PWA build'], challenges: [challenge('Offline sync conflicts', 'Used timestamped merge strategy with server reconciliation.')],
      results: ['1,200 beta users', '4.8★ average feedback'],
    }),
    P('Terra Travel Booking UI', 'UI/UX Design', 'A trip-planning interface that makes comparing itineraries effortless.', ['Figma', 'Prototyping', 'UX Research'], '2024-09-01', {
      ...base('terra-travel'), order: 8,
      overview: 'Redesigned the booking funnel for a boutique travel company.',
      objectives: ['Reduce abandonment', 'Clarify pricing'], requirements: ['Search', 'Compare', 'Checkout'],
      process: ['Journey mapping', 'Prototype', 'A/B tests'], challenges: [challenge('Price transparency', 'Introduced a running total with clear breakdowns.')],
      results: ['Funnel abandonment down 22%'],
    }),
    P('Insight Admin Panel', 'Web Development', 'A secure back-office tool for managing customers, orders and reports.', ['Angular', 'Node.js', 'MongoDB', 'JWT'], '2024-06-20', {
      ...base('insight-analytics'), order: 9, githubUrl: 'https://github.com/',
      overview: 'Role-based admin panel replacing a patchwork of spreadsheets.',
      objectives: ['Single source of truth', 'Audit trail'], requirements: ['RBAC', 'Exports', 'Search'],
      process: ['Process mapping', 'API-first build', 'UAT'], challenges: [challenge('Fine-grained permissions', 'Policy-based guards on both client and API.')],
      results: ['Spreadsheet usage eliminated', 'Order processing 35% faster'],
    }),
  ]);

  await M.Experience.create([
    { company: 'Freelance (Self-employed)', title: 'Full-Stack Developer & UI Designer', employmentType: 'Freelance', startDate: d('2022-03-01'), current: true, location: 'Remote',
      responsibilities: ['Design and build websites, web apps and brand assets for international clients', 'Scope projects, estimate and manage delivery end to end'],
      achievements: ['Delivered 40+ projects with a 5-star average review', 'Built a reusable Angular component library cutting build time by 30%'], technologies: ['Angular', 'Node.js', 'MongoDB', 'Figma'] },
    { company: 'Brightside Studio', title: 'Senior Front-End Developer', employmentType: 'Full-time', startDate: d('2019-06-01'), endDate: d('2022-02-28'), location: 'London, UK',
      responsibilities: ['Led front-end for client web applications', 'Mentored junior developers and ran design-dev handoffs'],
      achievements: ['Introduced a design system adopted across 12 projects', 'Improved average Lighthouse score from 62 to 91'], technologies: ['Angular', 'TypeScript', 'SCSS', 'Jest'] },
    { company: 'PixelForge Agency', title: 'UI Designer / Junior Developer', employmentType: 'Full-time', startDate: d('2017-07-01'), endDate: d('2019-05-31'), location: 'Berlin, Germany',
      responsibilities: ['Designed interfaces in Figma and Photoshop', 'Converted designs to responsive HTML/CSS'],
      achievements: ['Shipped 25 marketing sites', 'Won the agency\'s internal innovation award'], technologies: ['HTML5', 'CSS3', 'JavaScript', 'Photoshop'] },
  ]);

  await M.Education.create([
    { degree: 'B.Des. in Interaction Design', institution: 'City Design University', startYear: 2013, endYear: 2017, description: 'Graduated with distinction; thesis on accessible interface patterns.' },
    { degree: 'Diploma in Web Development', institution: 'Open Tech Institute', startYear: 2016, endYear: 2017, description: 'Evening programme covering JavaScript, databases and responsive design.' },
  ]);

  await M.Certification.create([
    { title: 'Professional Angular Developer', issuer: 'Demo Cert Authority', issueDate: d('2024-05-10'), image: '/demo/cert-1.svg', verifyUrl: 'https://example.com/verify/angular' },
    { title: 'UX Design Professional', issuer: 'Demo Design Academy', issueDate: d('2023-02-22'), image: '/demo/cert-2.svg', verifyUrl: 'https://example.com/verify/ux' },
    { title: 'MongoDB Developer Associate', issuer: 'Demo Data Institute', issueDate: d('2022-09-15'), image: '/demo/cert-3.svg', verifyUrl: 'https://example.com/verify/mongo' },
  ]);

  await M.Testimonial.create([
    { clientName: 'Priya Shah', company: 'Nova Home', designation: 'Head of E-commerce', image: '/demo/c1.svg', rating: 5, projectName: 'Nova Commerce Store', review: 'Alex rebuilt our storefront and the difference was immediate – pages load instantly and our mobile sales jumped. Communication was exceptional throughout.', status: 'approved' },
    { clientName: 'Daniel Okafor', company: 'Pulse', designation: 'CTO', image: '/demo/c2.svg', rating: 5, projectName: 'Pulse Analytics Dashboard', review: 'A rare mix of designer and engineer. The dashboard is beautiful and the code is clean enough that our own team took it over without friction.', status: 'approved' },
    { clientName: 'Marta Kowalska', company: 'Lumen', designation: 'Founder', image: '/demo/c3.svg', rating: 5, projectName: 'Lumen Product Landing Page', review: 'Our launch page exceeded every goal. Alex understood the story we wanted to tell and brought it to life with tasteful motion.', status: 'approved' },
    { clientName: 'Jonas Weber', company: 'Craft Studio', designation: 'Creative Director', image: '/demo/c4.svg', rating: 4, projectName: 'Craft Studio Portfolio', review: 'Thoughtful, reliable and a joy to work with. Delivered on time and our enquiries are up since launch.', status: 'approved' },
    { clientName: 'Sample Pending Reviewer', company: 'Example Co', designation: 'Manager', rating: 5, projectName: 'Website Design', review: 'This is a pending review submitted through the public form – approve it from the admin dashboard to publish.', status: 'pending' },
  ]);

  await M.Package.create([
    { name: 'Basic', price: 499, description: 'Perfect for personal brands and small businesses.', features: ['Single-page website', 'Responsive design', 'Basic contact form', 'Basic SEO setup'], order: 1 },
    { name: 'Standard', price: 1499, description: 'A complete website for growing businesses.', popular: true, features: ['Multi-page website', 'Custom UI design', 'Responsive development', 'Contact form', 'SEO-friendly structure'], order: 2 },
    { name: 'Premium', price: 3999, description: 'A full custom platform with back-end and admin.', features: ['Custom website design', 'Advanced functionality', 'Backend integration', 'Admin dashboard', 'Performance optimisation', 'Post-launch support'], order: 3 },
  ]);

  const post = (title, category, excerpt, img, tags, publishAt, paras) => ({
    title, category, excerpt, tags, featuredImage: `/demo/${img}.svg`, status: 'published', publishAt: d(publishAt),
    authorName: 'Alex Morgan', authorBio: 'Developer & designer writing about the web.',
    seoTitle: `${title} | Alex Morgan`, seoDescription: excerpt,
    content: paras.map((p, i) => (i === 0 ? `<p>${p}</p>` : p.startsWith('#') ? `<h2>${p.slice(1)}</h2>` : `<p>${p}</p>`)).join(''),
  });
  await M.Post.create([
    post('10 Angular Performance Tips I Use on Every Project', 'Frontend Development', 'Practical, low-effort changes that make Angular apps noticeably faster.', 'blog-1', ['Angular', 'Performance'], '2026-11-05', [
      'Performance is a feature. These are the habits I apply to every Angular build before launch.', '#Use OnPush and signals', 'Prefer OnPush change detection and signals to limit work to what changed. It is the single biggest win for large component trees.', '#Lazy-load routes', 'Split by route so users download only what they need. Combine with preloading strategies for a smoother feel.', '#Optimise images', 'Serve responsive WebP, set explicit dimensions and lazy-load below the fold.']),
    post('Designing Dark Mode That Actually Looks Good', 'UI/UX Design', 'Dark mode is more than inverted colours. Here is how to design it properly.', 'blog-2', ['UI', 'Dark mode'], '2026-10-12', [
      'Great dark themes are designed, not generated.', '#Avoid pure black', 'Use deep neutral greys to reduce harsh contrast and allow elevation through lighter surfaces.', '#Rethink your accents', 'Saturated colours vibrate on dark backgrounds – desaturate slightly and test contrast ratios.']),
    post('How I Scope a Freelance Project in One Call', 'Freelancing', 'A simple framework to turn a vague idea into a clear, priced proposal.', 'blog-3', ['Freelancing', 'Process'], '2026-09-01', [
      'Clear scope protects both you and the client.', '#Ask about outcomes first', 'Start with business goals rather than features. It changes the entire conversation.', '#Write it down', 'Summarise deliverables, timeline and exclusions in plain language right after the call.']),
    post('Building a REST API with Express and MongoDB', 'Tutorials', 'A step-by-step walkthrough of a secure, well-structured Node.js API.', 'blog-4', ['Node.js', 'MongoDB', 'API'], '2026-07-18', [
      'Let us build a small but production-minded API.', '#Project structure', 'Separate routes, models and middleware so each piece stays small and testable.', '#Security basics', 'Hash passwords with bcrypt, validate input, rate-limit sensitive routes and never trust the client.']),
    post('Five Websites That Inspire My Design Work', 'Design Inspiration', 'A curated look at sites with outstanding typography, motion and layout.', 'blog-5', ['Inspiration', 'Typography'], '2026-05-09', [
      'Inspiration is everywhere if you know how to look.', '#Typography first', 'Strong type hierarchies make interfaces feel confident and calm.', '#Motion with purpose', 'The best animations explain what is happening, they do not just decorate.']),
    post('Why Every Business Needs a Fast Website in 2026', 'Technology', 'Speed affects SEO, conversions and brand perception. Here is what to measure.', 'blog-6', ['SEO', 'Performance'], '2026-03-02', [
      'Users decide within seconds whether to stay.', '#Measure real-user metrics', 'Track Core Web Vitals and fix the biggest bottleneck first.', '#Keep it simple', 'Fewer scripts, optimised images and good hosting solve most problems.']),
  ]);
};
