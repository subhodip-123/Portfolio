import { Component, Input, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Profile } from '../core/models';
import { SeoService } from '../core/seo.service';
import { API } from '../core/config';
import { SectionHeadComponent } from '../shared/section-head.component';
import { EnquiryFormComponent } from '../shared/enquiry-form.component';

@Component({
  selector: 'app-hire-me-page',
  imports: [RouterLink, SectionHeadComponent, EnquiryFormComponent],
  template: `
  <section class="section page-top"><div class="container">
    <app-section-head eyebrow="Hire Me" title="Let's Work Together" sub="Request a project proposal, start client onboarding or just ask a question." [h1]="true" />
    @if (p) { <div class="status-pill mb-4" [class.off]="!p.availability.available"><span class="dot"></span>{{ p.availability.available ? 'Available for freelance work' : 'Currently booked' }} – {{ p.availability.text }}</div> }
    <div class="mb-4">
      @for (t of types; track t.key) { <button class="filter-btn" [class.active]="type === t.key" (click)="type = t.key">{{ t.label }}</button> }
    </div>
    <div class="row g-4">
      <div class="col-lg-8"><app-enquiry-form [type]="type" [service]="service" [button]="button" /></div>
      <div class="col-lg-4">
        <div class="card-x p-4 mb-3"><h2 class="h5">What happens next?</h2>
          <ol class="text-muted small ps-3 mb-0"><li class="mb-2">I review your request within 1 business day.</li><li class="mb-2">We schedule a short discovery call.</li><li class="mb-2">You receive a proposal with scope, timeline and price.</li><li>We kick off!</li></ol></div>
        @if (pkg) { <div class="alert-x ok mb-3">Package selected: <strong>{{ pkg }}</strong></div> }
        <a class="btn btn-ghost w-100 mb-2" [href]="api + '/brochure'"><i class="bi bi-file-earmark-pdf"></i> Download Service Brochure</a>
        @if (p?.calendlyUrl) { <a class="btn btn-ghost w-100" [href]="p?.calendlyUrl" target="_blank" rel="noopener"><i class="bi bi-calendar-event"></i> Book a call</a> }
        <a class="btn btn-ghost w-100 mt-2" routerLink="/pricing">View Pricing</a>
      </div>
    </div>
  </div></section>`,
})
export class HireMePage implements OnInit {
  @Input() service?: string; @Input() package?: string;
  private api2 = inject(ApiService); private seo = inject(SeoService);
  api = API; p?: Profile; type: 'contact' | 'hire' | 'proposal' | 'onboarding' = 'hire';
  types = [{ key: 'hire' as const, label: 'Hire Me' }, { key: 'proposal' as const, label: 'Request a Proposal' }, { key: 'onboarding' as const, label: 'Client Onboarding' }];
  get pkg() { return this.package; }
  get button() { return ({ hire: 'Send Enquiry', proposal: 'Request Proposal', onboarding: 'Submit Onboarding Details', contact: 'Send' } as const)[this.type]; }
  ngOnInit() {
    this.api2.profile().subscribe((p) => (this.p = p));
    if (this.package) this.type = 'proposal';
    this.seo.set({ title: 'Hire Me', description: 'Hire a freelance web developer and UI designer. Request a proposal or start onboarding.' });
  }
}
