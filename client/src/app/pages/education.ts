import { Component, OnInit, inject } from '@angular/core';
import { ApiService } from '../core/api.service';
import { Education } from '../core/models';
import { SeoService } from '../core/seo.service';
import { SectionHeadComponent } from '../shared/section-head.component';

@Component({
  selector: 'app-education-page',
  imports: [SectionHeadComponent],
  template: `
  <section class="section page-top"><div class="container" style="max-width:900px">
    <app-section-head eyebrow="Education" title="Learning & qualifications" [h1]="true" />
    <div class="timeline">@for (e of items; track e._id) {
      <div class="item" data-aos="fade-up"><div class="card-x p-4"><span class="chip">{{ e.startYear }} – {{ e.endYear }}</span><h2 class="h5">{{ e.degree }}</h2><div class="text-primary fw-semibold">{{ e.institution }}</div><p class="text-muted mb-0 mt-2">{{ e.description }}</p></div></div> }</div>
  </div></section>`,
})
export class EducationPage implements OnInit {
  private api = inject(ApiService); private seo = inject(SeoService);
  items: Education[] = [];
  ngOnInit() { this.api.education().subscribe((x) => (this.items = x)); this.seo.set({ title: 'Education', description: 'Academic background and qualifications.' }); }
}
