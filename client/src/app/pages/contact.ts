import { Component, Input, OnInit, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ApiService } from '../core/api.service';
import { Profile } from '../core/models';
import { SeoService } from '../core/seo.service';
import { SectionHeadComponent } from '../shared/section-head.component';
import { EnquiryFormComponent } from '../shared/enquiry-form.component';

@Component({
  selector: 'app-contact-page',
  imports: [SectionHeadComponent, EnquiryFormComponent],
  template: `
  <section class="section" [class.page-top]="!embedded" [class.alt]="embedded" id="contact"><div class="container">
    <app-section-head eyebrow="Contact" title="Have a project in mind?" sub="Let's work together. Tell me about it and I'll reply within one business day." [h1]="!embedded" />
    <div class="row g-4">
      <div class="col-lg-4" data-aos="fade-right">
        @if (p) {
          <div class="card-x p-4 mb-3"><h3 class="h5">Let's Build Something Amazing</h3>
            <p class="text-muted small">{{ p.availability.text }}</p>
            <p class="mb-2"><i class="bi bi-envelope text-primary me-2"></i><a [href]="'mailto:' + p.email">{{ p.email }}</a></p>
            <p class="mb-2"><i class="bi bi-telephone text-primary me-2"></i><a [href]="'tel:' + p.phone">{{ p.phone }}</a></p>
            <p class="mb-3"><i class="bi bi-geo-alt text-primary me-2"></i>{{ p.location }}</p>
            @if (p.whatsapp) { <a class="btn btn-sm w-100 mb-2 text-white" style="background:#25d366" [href]="'https://wa.me/' + p.whatsapp" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> WhatsApp me</a> }
            @if (p.calendlyUrl) { <a class="btn btn-ghost btn-sm w-100 mb-2" [href]="p.calendlyUrl" target="_blank" rel="noopener"><i class="bi bi-calendar-event"></i> Book a meeting</a> }
            <div class="social-row mt-3">@for (s of p.socials; track s.name) { <a [href]="s.url" target="_blank" rel="noopener" [attr.aria-label]="s.name"><i class="bi" [class]="s.icon"></i></a> }</div>
          </div>
          @if (map) { <iframe class="w-100 rounded-4 border-0" height="220" [src]="map" loading="lazy" title="Location map"></iframe> }
        }
      </div>
      <div class="col-lg-8" data-aos="fade-left"><app-enquiry-form type="contact" button="Send Message" /></div>
    </div>
  </div></section>`,
})
export class ContactPage implements OnInit {
  @Input() embedded = false;
  private api = inject(ApiService); private seo = inject(SeoService); private san = inject(DomSanitizer);
  p?: Profile; map?: SafeResourceUrl;
  ngOnInit() {
    this.api.profile().subscribe((p) => {
      this.p = p;
      if (p.mapEmbedUrl?.startsWith('https://www.google.com/maps/embed')) this.map = this.san.bypassSecurityTrustResourceUrl(p.mapEmbedUrl);
    });
    if (!this.embedded) this.seo.set({ title: 'Contact', description: 'Get in touch for web design, development and UI/UX projects.' });
  }
}
