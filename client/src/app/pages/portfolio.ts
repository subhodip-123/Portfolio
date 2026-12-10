import { Component, Input, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Project } from '../core/models';
import { SeoService } from '../core/seo.service';
import { ProjectCardComponent } from '../shared/project-card.component';
import { SectionHeadComponent } from '../shared/section-head.component';

const FILTERS: { label: string; match: string[] }[] = [
  { label: 'All Projects', match: [] },
  { label: 'Web Design', match: ['Website Design', 'Landing Pages'] },
  { label: 'Web Development', match: ['Web Development', 'Dashboard Design'] },
  { label: 'UI/UX Design', match: ['UI/UX Design', 'Mobile App Design', 'Dashboard Design'] },
  { label: 'E-commerce', match: ['E-commerce'] },
  { label: 'Branding', match: ['Branding', 'Graphic Design'] },
];

@Component({
  selector: 'app-portfolio-page',
  imports: [RouterLink, ProjectCardComponent, SectionHeadComponent],
  template: `
  <section class="section" [class.page-top]="!embedded" id="portfolio">
    <div class="container">
      <app-section-head eyebrow="Portfolio" title="Selected work" sub="A selection of recent projects across design, development and branding." [h1]="!embedded" />
      <div class="mb-4" role="group" aria-label="Filter projects">
        @for (f of filters; track f.label) { <button class="filter-btn" [class.active]="active === f" (click)="active = f">{{ f.label }}</button> }
      </div>
      <div class="row g-4">
        @for (p of shown; track p._id) { <div class="col-md-6 col-lg-4" data-aos="fade-up"><app-project-card [p]="p" /></div> }
        @empty { <p class="text-muted">No projects in this category yet.</p> }
      </div>
      @if (embedded) { <div class="text-center mt-5"><a class="btn btn-ghost" routerLink="/portfolio">View All Projects <i class="bi bi-arrow-right"></i></a></div> }
    </div>
  </section>`,
})
export class PortfolioPage implements OnInit {
  @Input() embedded = false; @Input() limit = 0;
  private api = inject(ApiService); private seo = inject(SeoService);
  projects: Project[] = []; filters = FILTERS; active = FILTERS[0];
  get shown() {
    const list = this.active.match.length ? this.projects.filter((p) => this.active.match.includes(p.category)) : this.projects;
    return this.limit ? list.slice(0, this.limit) : list;
  }
  ngOnInit() {
    this.api.projects().subscribe((p) => (this.projects = p));
    if (!this.embedded) this.seo.set({ title: 'Portfolio', description: 'Case studies and selected projects in web design, development, UI/UX, e-commerce and branding.' });
  }
}
