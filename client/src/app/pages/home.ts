import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Profile } from '../core/models';
import { ImgPipe } from '../core/img.pipe';
import { API } from '../core/config';
import { SeoService } from '../core/seo.service';
import { AboutPage } from './about';
import { SkillsPage } from './skills';
import { ServicesPage } from './services';
import { PortfolioPage } from './portfolio';
import { ProcessSection } from './process';
import { ExperiencePage } from './experience';
import { TestimonialsPage } from './testimonials';
import { PricingPage } from './pricing';
import { BlogPage } from './blog';
import { ContactPage } from './contact';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, ImgPipe, AboutPage, SkillsPage, ServicesPage, PortfolioPage, ProcessSection, ExperiencePage, TestimonialsPage, PricingPage, BlogPage, ContactPage],
  template: `
  <section class="hero" id="home">
    <div class="blob b1"></div><div class="blob b2"></div>
    <div class="container">
      @if (p) {
        <div class="row align-items-center g-5">
          <div class="col-lg-7" data-aos="fade-up">
            <div class="status-pill mb-4" [class.off]="!p.availability.available"><span class="dot"></span>{{ p.availability.available ? 'Available for freelance work' : 'Currently booked' }}</div>
            <p class="eyebrow d-block">Hi, I'm {{ p.name }}</p>
            <h1>{{ head[0] }}@if (head[1]) {&amp; <span class="grad-text">{{ head[1] }}</span>}</h1>
            <p class="h3 mt-3 fw-semibold" aria-live="off"><span class="typed grad-text">{{ typed }}</span><span class="caret">&nbsp;</span></p>
            <p class="lead text-muted mt-3" style="max-width:560px">{{ p.tagline }}</p>
            <div class="d-flex flex-wrap gap-2 my-4">
              <a class="btn btn-accent btn-lg" routerLink="/portfolio">View My Work</a>
              <a class="btn btn-ghost btn-lg" routerLink="/hire-me">Hire Me</a>
              <a class="btn btn-ghost btn-lg" [href]="api + '/resume'"><i class="bi bi-download"></i> Download Resume</a>
            </div>
            <div class="social-row">@for (s of p.socials; track s.name) { <a [href]="s.url" target="_blank" rel="noopener" [attr.aria-label]="s.name"><i class="bi" [class]="s.icon"></i></a> }</div>
          </div>
          <div class="col-lg-5" data-aos="zoom-in">
            <div class="hero-photo"><div class="ring"></div><img [src]="p.photo | img" [alt]="p.name + ' – profile photo'" width="440" height="440" />
              <div class="float-card" style="top:6%;left:-6%"><i class="bi bi-code-slash text-primary"></i> {{ p.stats.yearsExperience }}+ yrs experience</div>
              <div class="float-card" style="bottom:8%;right:-4%;animation-delay:-3s"><i class="bi bi-emoji-smile text-primary"></i> {{ p.stats.happyClients }}+ happy clients</div></div>
          </div>
        </div>
      }
    </div>
  </section>
  <app-about-page [embedded]="true" />
  <app-skills-page [embedded]="true" />
  <app-services-page [embedded]="true" [limit]="6" />
  <app-portfolio-page [embedded]="true" [limit]="6" />
  <app-process-section />
  <app-experience-page [embedded]="true" />
  <app-testimonials-page [embedded]="true" />
  <app-pricing-page [embedded]="true" />
  <app-blog-page [embedded]="true" [limit]="3" />
  <section class="section pt-0"><div class="container"><div class="cta-band text-center" data-aos="zoom-in">
    <h2 class="section-title text-white">Let's Build Something Amazing</h2><p class="opacity-75">Have a project in mind? Let's work together.</p>
    <a class="btn btn-light btn-lg" routerLink="/hire-me">Start a Project</a></div></div></section>
  <app-contact-page [embedded]="true" />`,
})
export class HomePage implements OnInit, OnDestroy {
  private apiSvc = inject(ApiService); private seo = inject(SeoService);
  get head() { return (this.p?.title || '').split('&').map((x) => x.trim()); }
  api = API; p?: Profile; typed = '';
  private timer?: any; private ri = 0; private ci = 0; private del = false;
  ngOnInit() {
    this.apiSvc.profile().subscribe((p) => {
      this.p = p;
      this.seo.set({
        title: `${p.name} – ${p.title}`, description: p.tagline, image: p.photo,
        jsonLd: { '@context': 'https://schema.org', '@type': 'Person', name: p.name, jobTitle: p.title, description: p.intro, email: p.email, sameAs: p.socials.map((s) => s.url), image: p.photo },
      });
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) this.tick(); else this.typed = p.heroRoles[0] || '';
    });
  }
  private tick() {
    const roles = this.p?.heroRoles?.length ? this.p.heroRoles : [''];
    const word = roles[this.ri % roles.length];
    this.ci += this.del ? -1 : 1;
    this.typed = word.slice(0, this.ci);
    let delay = this.del ? 40 : 90;
    if (!this.del && this.ci === word.length) { this.del = true; delay = 1400; }
    else if (this.del && this.ci === 0) { this.del = false; this.ri++; delay = 300; }
    this.timer = setTimeout(() => this.tick(), delay);
  }
  ngOnDestroy() { clearTimeout(this.timer); }
}
