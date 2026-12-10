import { Component, Input, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Service } from '../core/models';
import { SeoService } from '../core/seo.service';
import { API } from '../core/config';
import { SectionHeadComponent } from '../shared/section-head.component';

@Component({
  selector: 'app-services-page',
  imports: [RouterLink, SectionHeadComponent],
  template: `
  <section class="section alt" [class.page-top]="!embedded" id="services">
    <div class="container">
      <app-section-head eyebrow="Services" title="What I can do for you" sub="From first sketch to final deployment – pick a service or combine several." [h1]="!embedded" />
      <div class="row g-4">
        @for (s of shown; track s._id; let i = $index) {
          <div class="col-md-6 col-lg-4" data-aos="fade-up" [attr.data-aos-delay]="(i % 3) * 80">
            <article class="card-x hoverable p-4 d-flex flex-column">
              <div class="icon-badge mb-3"><i class="bi" [class]="s.icon"></i></div>
              <h3 class="h5 fw-bold">{{ s.title }}</h3>
              <p class="text-muted small">{{ s.description }}</p>
              <ul class="check-list small mb-3 flex-grow-1">@for (d of s.deliverables; track d) { <li>{{ d }}</li> }</ul>
              <div class="fw-semibold mb-3">{{ s.startingPrice }}</div>
              <div class="d-flex gap-2"><a class="btn btn-ghost btn-sm" [routerLink]="['/services', s.slug]">View Details</a><a class="btn btn-accent btn-sm" routerLink="/hire-me" [queryParams]="{ service: s.title }">Get a Quote</a></div>
            </article>
          </div>
        }
      </div>
      @if (embedded && limit) { <div class="text-center mt-5"><a class="btn btn-ghost" routerLink="/services">All Services <i class="bi bi-arrow-right"></i></a>
        <a class="btn btn-ghost ms-2" [href]="api + '/brochure'"><i class="bi bi-file-earmark-pdf"></i> Service Brochure</a></div> }
      @if (!embedded) { <div class="text-center mt-5"><a class="btn btn-accent" [href]="api + '/brochure'"><i class="bi bi-file-earmark-pdf"></i> Download Service Brochure</a></div> }
    </div>
  </section>`,
})
export class ServicesPage implements OnInit {
  @Input() embedded = false; @Input() limit = 0;
  private apiSvc = inject(ApiService); private seo = inject(SeoService);
  api = API; services: Service[] = [];
  get shown() { return this.limit ? this.services.slice(0, this.limit) : this.services; }
  ngOnInit() {
    this.apiSvc.services().subscribe((s) => (this.services = s));
    if (!this.embedded) this.seo.set({ title: 'Services', description: 'Website design & development, UI/UX, e-commerce, branding and SEO services.' });
  }
}
