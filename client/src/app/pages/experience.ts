import { Component, Input, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Experience } from '../core/models';
import { SeoService } from '../core/seo.service';
import { SectionHeadComponent } from '../shared/section-head.component';

@Component({
  selector: 'app-experience-page',
  imports: [DatePipe, RouterLink, SectionHeadComponent],
  template: `
  <section class="section alt" [class.page-top]="!embedded" id="experience">
    <div class="container" style="max-width:960px">
      <app-section-head eyebrow="Experience" title="Where I've worked" sub="Most recent first." [h1]="!embedded" />
      <div class="timeline">
        @for (e of items; track e._id) {
          <div class="item" data-aos="fade-up"><article class="card-x p-4">
            <div class="d-flex flex-wrap justify-content-between gap-2">
              <div><h3 class="h5 mb-1">{{ e.title }}</h3><div class="text-primary fw-semibold">{{ e.company }}</div></div>
              <div class="text-md-end small text-muted"><div>{{ e.startDate | date: 'MMM y' }} – {{ e.current ? 'Present' : (e.endDate | date: 'MMM y') }}</div><div>{{ e.employmentType }} · {{ e.location }}</div></div>
            </div>
            @if (e.responsibilities.length) { <h4 class="h6 mt-3">Responsibilities</h4><ul class="check-list">@for (r of e.responsibilities; track r) { <li>{{ r }}</li> }</ul> }
            @if (e.achievements.length) { <h4 class="h6 mt-3">Achievements</h4><ul class="check-list">@for (r of e.achievements; track r) { <li>{{ r }}</li> }</ul> }
            <div class="mt-3">@for (t of e.technologies; track t) { <span class="chip">{{ t }}</span> }</div>
          </article></div>
        }
      </div>
      @if (embedded) { <div class="text-center mt-4"><a class="btn btn-ghost" routerLink="/education">Education</a> <a class="btn btn-ghost" routerLink="/certifications">Certifications</a></div> }
    </div>
  </section>`,
})
export class ExperiencePage implements OnInit {
  @Input() embedded = false;
  private api = inject(ApiService); private seo = inject(SeoService);
  items: Experience[] = [];
  ngOnInit() {
    // newest first: current roles lead, then by start date
    this.api.experience().subscribe((x) => (this.items = [...x].sort((a, b) => +b.current - +a.current || +new Date(b.startDate) - +new Date(a.startDate))));
    if (!this.embedded) this.seo.set({ title: 'Work Experience', description: 'Professional experience timeline: roles, responsibilities, achievements and technologies.' });
  }
}
