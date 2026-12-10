import { Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ApiService } from '../core/api.service';
import { Certification } from '../core/models';
import { ImgPipe } from '../core/img.pipe';
import { SeoService } from '../core/seo.service';
import { SectionHeadComponent } from '../shared/section-head.component';
import { LightboxComponent } from '../shared/lightbox.component';

@Component({
  selector: 'app-certifications-page',
  imports: [DatePipe, ImgPipe, SectionHeadComponent, LightboxComponent],
  template: `
  <section class="section page-top"><div class="container">
    <app-section-head eyebrow="Certifications" title="Verified credentials" [h1]="true" />
    <div class="row g-4">@for (c of items; track c._id; let i = $index) {
      <div class="col-md-6 col-lg-4" data-aos="fade-up"><div class="card-x hoverable overflow-hidden">
        @if (c.image) { <button type="button" class="p-0 border-0 bg-transparent w-100" (click)="lb = i" [attr.aria-label]="'Preview ' + c.title"><img class="w-100" [src]="c.image | img" [alt]="c.title + ' certificate'" loading="lazy" /></button> }
        <div class="p-4"><h2 class="h6">{{ c.title }}</h2><div class="text-muted small">{{ c.issuer }} · {{ c.issueDate | date: 'MMM y' }}</div>
          @if (c.verifyUrl) { <a class="btn btn-ghost btn-sm mt-3" [href]="c.verifyUrl" target="_blank" rel="noopener"><i class="bi bi-patch-check"></i> Verify</a> }</div>
      </div></div> }</div>
    @if (lb >= 0) { <app-lightbox [images]="images" [(index)]="lb" (closed)="lb = -1" /> }
  </div></section>`,
})
export class CertificationsPage implements OnInit {
  private api = inject(ApiService); private seo = inject(SeoService);
  items: Certification[] = []; lb = -1;
  get images() { return this.items.map((i) => i.image); }
  ngOnInit() { this.api.certifications().subscribe((x) => (this.items = x)); this.seo.set({ title: 'Certifications', description: 'Professional certifications with verification links.' }); }
}
