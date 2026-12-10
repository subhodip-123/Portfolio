import { Component, Input, OnChanges, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Service } from '../core/models';
import { SeoService } from '../core/seo.service';

@Component({
  selector: 'app-service-detail-page',
  imports: [RouterLink],
  template: `
  <section class="section page-top"><div class="container" style="max-width:900px">
    @if (s) {
      <a routerLink="/services" class="small"><i class="bi bi-arrow-left"></i> All services</a>
      <div class="icon-badge my-4"><i class="bi" [class]="s.icon"></i></div>
      <h1 class="section-title">{{ s.title }}</h1>
      <p class="lead text-muted mt-3">{{ s.description }}</p>
      <div class="prose" [innerHTML]="s.details"></div>
      <div class="card-x p-4 my-4"><h2 class="h5">Key deliverables</h2><ul class="check-list mb-0">@for (d of s.deliverables; track d) { <li>{{ d }}</li> }</ul></div>
      <p class="fw-semibold">{{ s.startingPrice }}</p>
      <a class="btn btn-accent" routerLink="/hire-me" [queryParams]="{ service: s.title }">Get a Quote</a>
    } @else if (notFound) { <h1>Service not found</h1><a routerLink="/services">Back to services</a> }
  </div></section>`,
})
export class ServiceDetailPage implements OnChanges {
  @Input() slug = '';
  private api = inject(ApiService); private seo = inject(SeoService);
  s?: Service; notFound = false;
  ngOnChanges() {
    this.api.service(this.slug).subscribe({
      next: (s) => { this.s = s; this.seo.set({ title: s.title, description: s.description }); },
      error: () => (this.notFound = true),
    });
  }
}
