export interface Social { name: string; url: string; icon: string; }
export interface Profile {
  name: string; brand: string; title: string; heroRoles: string[]; tagline: string; intro: string; bio: string[];
  photo: string; email: string; phone: string; whatsapp: string; location: string; mapEmbedUrl: string; calendlyUrl: string; gaId: string;
  availability: { available: boolean; text: string }; socials: Social[]; resumeUrl: string; brochureUrl: string;
  stats: { yearsExperience: number; projectsCompleted: number; happyClients: number; technologies: number };
  philosophy: string; objectives: string; interests: string[]; journey: { year: string; title: string; text: string }[];
}
export interface Project {
  _id: string; slug: string; title: string; category: string; shortDescription: string; thumbnail: string; images: string[];
  technologies: string[]; completedAt: string; client?: string; liveUrl?: string; githubUrl?: string; overview?: string;
  objectives: string[]; requirements: string[]; process: string[]; challenges: { challenge: string; solution: string }[];
  results: string[]; published: boolean; featured: boolean;
}
export interface Service {
  _id: string; slug: string; title: string; icon: string; description: string; details: string; deliverables: string[]; startingPrice: string;
}
export interface Skill { _id: string; name: string; group: 'Developer' | 'Designer'; icon: string; level: number; showLevel: boolean; years: number; }
export interface Experience {
  _id: string; company: string; title: string; employmentType: string; startDate: string; endDate?: string; current: boolean;
  location: string; responsibilities: string[]; achievements: string[]; technologies: string[];
}
export interface Education { _id: string; degree: string; institution: string; startYear: number; endYear: number; description: string; }
export interface Certification { _id: string; title: string; issuer: string; issueDate: string; image: string; verifyUrl: string; }
export interface Testimonial { _id: string; clientName: string; company: string; designation: string; image: string; rating: number; review: string; projectName: string; }
export interface Pkg { _id: string; name: string; price: number; currency: string; description: string; features: string[]; popular: boolean; }
export interface Post {
  _id: string; slug: string; title: string; excerpt: string; content: string; category: string; tags: string[]; featuredImage: string;
  authorName: string; authorBio: string; publishAt: string; readingTime: number; seoTitle: string; seoDescription: string;
  comments?: { name: string; message: string; createdAt: string }[];
}
