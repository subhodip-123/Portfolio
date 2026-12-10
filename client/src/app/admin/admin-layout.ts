import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { ThemeService } from '../core/theme.service';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
  <div class="admin-shell">
    <aside class="admin-side" aria-label="Admin navigation">
      <div class="display-font h5 mb-3 px-2">Admin<span class="text-primary">.</span></div>
      @for (l of links; track l.path) { <a [routerLink]="l.path" routerLinkActive="active"><i class="bi" [class]="l.icon"></i> {{ l.label }}</a> }
      <hr style="border-color:var(--line)" />
      <a routerLink="/" target="_blank"><i class="bi bi-box-arrow-up-right"></i> View site</a>
      <a href="#" (click)="theme.toggle(); $event.preventDefault()"><i class="bi bi-circle-half"></i> Toggle theme</a>
      <a href="#" (click)="logout(); $event.preventDefault()"><i class="bi bi-box-arrow-left"></i> Sign out</a>
      <div class="small text-muted px-2 mt-2">{{ auth.user?.email }}</div>
    </aside>
    <main class="admin-main"><router-outlet /></main>
  </div>`,
})
export class AdminLayout {
  auth = inject(AuthService); theme = inject(ThemeService); private router = inject(Router);
  links = [
    { path: 'dashboard', label: 'Dashboard', icon: 'bi-speedometer2' }, { path: 'profile', label: 'Profile', icon: 'bi-person-badge' },
    { path: 'r/projects', label: 'Projects', icon: 'bi-kanban' }, { path: 'r/skills', label: 'Skills', icon: 'bi-bar-chart' },
    { path: 'r/services', label: 'Services', icon: 'bi-briefcase' }, { path: 'r/packages', label: 'Pricing Packages', icon: 'bi-tags' },
    { path: 'r/experience', label: 'Experience', icon: 'bi-building' }, { path: 'r/education', label: 'Education', icon: 'bi-mortarboard' },
    { path: 'r/certifications', label: 'Certifications', icon: 'bi-patch-check' }, { path: 'r/posts', label: 'Blog Posts', icon: 'bi-journal-text' },
    { path: 'enquiries', label: 'Enquiries', icon: 'bi-inbox' }, { path: 'r/testimonials', label: 'Testimonials', icon: 'bi-chat-quote' },
    { path: 'account', label: 'Account', icon: 'bi-shield-lock' },
  ];
  logout() { this.auth.logout(); this.router.navigate(['/admin/login']); }
}
