import { Component, Input, OnInit, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Pkg } from '../core/models';
import { SeoService } from '../core/seo.service';
import { SectionHeadComponent } from '../shared/section-head.component';

@Component({
  selector: 'app-pricing-page',
  imports: [RouterLink, DecimalPipe, SectionHeadComponent],
  template: `
  <section class="section" [class.page-top]="!embedded" id="pricing"><div class="container">
    <app-section-head eyebrow="Pricing" title="Simple, transparent packages" sub="Starting prices – every project is tailored, so request a proposal for an exact quote." [center]="true" [h1]="!embedded" />
    <div class="row g-4 justify-content-center align-items-stretch">
      @for (k of items; track k._id) {
        <div class="col-md-6 col-lg-4" data-aos="fade-up"><article class="card-x price-card p-4 p-lg-5" [class.popular]="k.popular">
          @if (k.popular) { <span class="ribbon">Most Popular</span> }
          <h3 class="h4">{{ k.name }}</h3><p class="text-muted small">{{ k.description }}</p>
          <div class="price my-3"><small class="fs-5 text-muted">{{ k.currency === 'USD' ? '$' : k.currency + ' ' }}</small>{{ k.price | number }}</div>
          <ul class="check-list mb-4">@for (f of k.features; track f) { <li>{{ f }}</li> }</ul>
          <a class="btn w-100" [class.btn-accent]="k.popular" [class.btn-ghost]="!k.popular" routerLink="/hire-me" [queryParams]="{ package: k.name }">Request Proposal</a>
        </article></div>
      }
    </div>
  </div></section>`,
})
export class PricingPage implements OnInit {
  @Input() embedded = false;
  private api = inject(ApiService); private seo = inject(SeoService);
  items: Pkg[] = [];
  ngOnInit() { this.api.packages().subscribe((x) => (this.items = x)); if (!this.embedded) this.seo.set({ title: 'Pricing & Packages', description: 'Website packages: Basic, Standard and Premium.' }); }
}
