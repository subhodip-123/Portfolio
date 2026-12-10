import { Component, HostListener, OnInit, inject } from '@angular/core';
import { NavigationEnd, NavigationStart, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import AOS from 'aos';
import { ApiService } from '../core/api.service';
import { Profile } from '../core/models';
import { ThemeService } from '../core/theme.service';
import { SeoService } from '../core/seo.service';
import { API } from '../core/config';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <a class="skip-link" href="#main">Skip to content</a>
    @if (loading) { <div class="page-loader"></div> }
    <header class="site-nav" [class.scrolled]="scrolled">
      <nav class="container d-flex align-items-center justify-content-between py-2" aria-label="Main">
        <a routerLink="/" class="brand">{{ p?.brand || 'portfolio' }}<span>.</span></a>
        <ul class="nav d-none d-xl-flex align-items-center mb-0">
          @for (l of links; track l.path) {
            <li><a class="nav-link" [routerLink]="l.path" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: l.path === '/' }">{{ l.label }}</a></li>
          }
        </ul>
        <div class="d-flex align-items-center gap-2">
          <button class="icon-btn" (click)="theme.toggle()" [attr.aria-label]="theme.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'">
            <i class="bi" [class.bi-moon-stars]="theme.theme === 'light'" [class.bi-sun]="theme.theme === 'dark'"></i>
          </button>
          <a class="btn btn-accent btn-sm d-none d-md-inline-block" [href]="api + '/resume'"><i class="bi bi-download"></i> Download CV</a>
          <button class="icon-btn d-xl-none" (click)="open = !open" [attr.aria-expanded]="open" aria-label="Toggle menu"><i class="bi" [class.bi-list]="!open" [class.bi-x-lg]="open"></i></button>
        </div>
      </nav>
      @if (open) {
        <div class="container pb-3 d-xl-none" style="max-height:80vh;overflow:auto">
          <ul class="list-unstyled mb-2">
            @for (l of links; track l.path) { <li><a class="nav-link" [routerLink]="l.path" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: l.path === '/' }">{{ l.label }}</a></li> }
          </ul>
          <a class="btn btn-accent w-100" [href]="api + '/resume'"><i class="bi bi-download"></i> Download CV</a>
        </div>
      }
    </header>
    <main id="main"><router-outlet /></main>

    <footer class="footer">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-4">
            <a routerLink="/" class="brand display-font h4">{{ p?.brand }}<span class="text-primary">.</span></a>
            <p class="text-muted mt-3">{{ p?.intro }}</p>
            <div class="social-row">@for (s of p?.socials; track s.name) { <a [href]="s.url" target="_blank" rel="noopener" [attr.aria-label]="s.name"><i class="bi" [class]="s.icon"></i></a> }</div>
          </div>
          <div class="col-6 col-lg-2"><h6>Explore</h6>@for (l of links.slice(0, 5); track l.path) { <a class="link" [routerLink]="l.path">{{ l.label }}</a> }</div>
          <div class="col-6 col-lg-2"><h6>More</h6>@for (l of links.slice(5); track l.path) { <a class="link" [routerLink]="l.path">{{ l.label }}</a> }<a class="link" routerLink="/hire-me">Hire Me</a></div>
          <div class="col-lg-4">
            <h6>Let's Build Something Amazing</h6>
            <p class="text-muted small">{{ p?.availability?.text }}</p>
            @if (p?.email) { <a class="link" [href]="'mailto:' + p?.email"><i class="bi bi-envelope me-2"></i>{{ p?.email }}</a> }
            @if (p?.phone) { <a class="link" [href]="'tel:' + p?.phone"><i class="bi bi-telephone me-2"></i>{{ p?.phone }}</a> }
            <a class="btn btn-accent btn-sm mt-2" routerLink="/hire-me">Hire Me</a>
          </div>
        </div>
        <hr class="my-4" style="border-color:var(--line)" />
        <div class="d-flex flex-wrap justify-content-between small text-muted gap-2">
          <span>© {{ year }} {{ p?.name }}. All rights reserved.</span>
          <span><a routerLink="/privacy-policy" class="text-muted">Privacy Policy</a> · <a routerLink="/terms" class="text-muted">Terms & Conditions</a> · <a routerLink="/admin" class="text-muted">Admin</a></span>
        </div>
      </div>
    </footer>

    @if (p?.whatsapp) { <a class="wa-float" [href]="'https://wa.me/' + p?.whatsapp" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><i class="bi bi-whatsapp"></i></a> }
    <button class="to-top" [class.show]="scrolled" (click)="top()" aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>
  `,
})
export class LayoutComponent implements OnInit {
  private router = inject(Router);
  private apiSvc = inject(ApiService);
  private seo = inject(SeoService);
  theme = inject(ThemeService);
  api = API;
  p?: Profile;
  scrolled = false; open = false; loading = false;
  year = new Date().getFullYear();
  links = [
    { path: '/', label: 'Home' }, { path: '/about', label: 'About' }, { path: '/skills', label: 'Skills' }, { path: '/services', label: 'Services' },
    { path: '/portfolio', label: 'Portfolio' }, { path: '/experience', label: 'Experience' }, { path: '/testimonials', label: 'Testimonials' },
    { path: '/pricing', label: 'Pricing' }, { path: '/blog', label: 'Blog' }, { path: '/contact', label: 'Contact' },
  ];
  ngOnInit() {
    AOS.init({ duration: 700, once: true, offset: 40, easing: 'ease-out-cubic', disable: () => matchMedia('(prefers-reduced-motion: reduce)').matches });
    this.apiSvc.profile().subscribe((p) => {
      this.p = p; this.seo.siteName = p.name;
      if (p.gaId) this.loadGA(p.gaId);
    });
    this.router.events.subscribe((e) => {
      if (e instanceof NavigationStart) this.loading = true;
      if (e instanceof NavigationEnd) { this.loading = false; this.open = false; this.apiSvc.track(e.urlAfterRedirects); setTimeout(() => AOS.refresh(), 300); }
    });
  }
  private loadGA(id: string) {
    if (!/^G-[A-Z0-9]+$/.test(id) || (window as any).gtag) return;
    const s = document.createElement('script'); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`; document.head.appendChild(s);
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).gtag = function () { (window as any).dataLayer.push(arguments); };
    (window as any).gtag('js', new Date()); (window as any).gtag('config', id);
  }
  @HostListener('window:scroll') onScroll() { this.scrolled = window.scrollY > 40; }
  top() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
}
