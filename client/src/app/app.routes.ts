import { Routes } from '@angular/router';
import { LayoutComponent } from './shared/layout.component';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', title: 'Home', loadComponent: () => import('./pages/home').then((m) => m.HomePage) },
      { path: 'about', loadComponent: () => import('./pages/about').then((m) => m.AboutPage) },
      { path: 'skills', loadComponent: () => import('./pages/skills').then((m) => m.SkillsPage) },
      { path: 'services', loadComponent: () => import('./pages/services').then((m) => m.ServicesPage) },
      { path: 'services/:slug', loadComponent: () => import('./pages/service-detail').then((m) => m.ServiceDetailPage) },
      { path: 'portfolio', loadComponent: () => import('./pages/portfolio').then((m) => m.PortfolioPage) },
      { path: 'portfolio/:slug', loadComponent: () => import('./pages/project-detail').then((m) => m.ProjectDetailPage) },
      { path: 'experience', loadComponent: () => import('./pages/experience').then((m) => m.ExperiencePage) },
      { path: 'education', loadComponent: () => import('./pages/education').then((m) => m.EducationPage) },
      { path: 'certifications', loadComponent: () => import('./pages/certifications').then((m) => m.CertificationsPage) },
      { path: 'testimonials', loadComponent: () => import('./pages/testimonials').then((m) => m.TestimonialsPage) },
      { path: 'pricing', loadComponent: () => import('./pages/pricing').then((m) => m.PricingPage) },
      { path: 'blog', loadComponent: () => import('./pages/blog').then((m) => m.BlogPage) },
      { path: 'blog/:slug', loadComponent: () => import('./pages/blog-detail').then((m) => m.BlogDetailPage) },
      { path: 'contact', loadComponent: () => import('./pages/contact').then((m) => m.ContactPage) },
      { path: 'hire-me', loadComponent: () => import('./pages/hire-me').then((m) => m.HireMePage) },
      { path: 'resume', loadComponent: () => import('./pages/resume').then((m) => m.ResumePage) },
      { path: 'privacy-policy', loadComponent: () => import('./pages/legal').then((m) => m.PrivacyPage) },
      { path: 'terms', loadComponent: () => import('./pages/legal').then((m) => m.TermsPage) },
    ],
  },
  { path: 'admin/login', title: 'Admin Login', loadComponent: () => import('./admin/login').then((m) => m.LoginPage) },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./admin/admin-layout').then((m) => m.AdminLayout),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', title: 'Dashboard', loadComponent: () => import('./admin/dashboard').then((m) => m.DashboardPage) },
      { path: 'profile', title: 'Profile', loadComponent: () => import('./admin/profile-admin').then((m) => m.ProfileAdminPage) },
      { path: 'enquiries', title: 'Enquiries', loadComponent: () => import('./admin/enquiries-admin').then((m) => m.EnquiriesAdminPage) },
      { path: 'account', title: 'Account', loadComponent: () => import('./admin/account').then((m) => m.AccountPage) },
      { path: 'r/:resource', loadComponent: () => import('./admin/resource-admin').then((m) => m.ResourceAdminPage) },
    ],
  },
  { path: '**', component: LayoutComponent, children: [{ path: '', title: 'Page not found', loadComponent: () => import('./pages/not-found').then((m) => m.NotFoundPage) }] },
];
