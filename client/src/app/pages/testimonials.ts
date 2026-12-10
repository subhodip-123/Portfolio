import { Component, Input, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../core/api.service';
import { Testimonial } from '../core/models';
import { SeoService } from '../core/seo.service';
import { SectionHeadComponent } from '../shared/section-head.component';
import { TestimonialCarouselComponent } from '../shared/testimonial-carousel.component';

@Component({
  selector: 'app-testimonials-page',
  imports: [ReactiveFormsModule, SectionHeadComponent, TestimonialCarouselComponent],
  template: `
  <section class="section" [class.page-top]="!embedded" [class.alt]="embedded" id="testimonials">
    <div class="container">
      <app-section-head eyebrow="Testimonials" title="Kind words from clients" [center]="true" [h1]="!embedded" />
      <app-testimonial-carousel [items]="items" />
      @if (!embedded) {
        <div class="card-x p-4 p-md-5 mt-5 mx-auto" style="max-width:720px">
          <h2 class="h4">Worked with me? Leave a review</h2>
          <p class="text-muted small">Reviews are published after approval.</p>
          <form [formGroup]="form" (ngSubmit)="submit()" class="row g-3" novalidate>
            <div class="col-md-6"><label class="form-label" for="t-name">Your name *</label><input id="t-name" class="form-control" formControlName="clientName" /></div>
            <div class="col-md-6"><label class="form-label" for="t-co">Company</label><input id="t-co" class="form-control" formControlName="company" /></div>
            <div class="col-md-6"><label class="form-label" for="t-des">Designation</label><input id="t-des" class="form-control" formControlName="designation" /></div>
            <div class="col-md-6"><label class="form-label" for="t-pr">Project name</label><input id="t-pr" class="form-control" formControlName="projectName" /></div>
            <div class="col-12"><label class="form-label" for="t-rate">Rating</label><select id="t-rate" class="form-select" formControlName="rating">@for (r of [5,4,3,2,1]; track r) {<option [ngValue]="r">{{ r }} stars</option>}</select></div>
            <div class="col-12"><label class="form-label" for="t-rev">Review *</label><textarea id="t-rev" rows="4" class="form-control" formControlName="review"></textarea></div>
            <div class="hp" aria-hidden="true"><input tabindex="-1" autocomplete="off" formControlName="website" /></div>
            <div class="col-12">
              @if (msg) { <div class="alert-x mb-3" [class.ok]="ok" [class.err]="!ok" role="status">{{ msg }}</div> }
              <button class="btn btn-accent">Submit Review</button>
            </div>
          </form>
        </div>
      }
    </div>
  </section>`,
})
export class TestimonialsPage implements OnInit {
  @Input() embedded = false;
  private api = inject(ApiService); private seo = inject(SeoService); private fb = inject(FormBuilder);
  items: Testimonial[] = []; msg = ''; ok = false; private ts = Date.now();
  form = this.fb.nonNullable.group({ clientName: ['', Validators.required], company: [''], designation: [''], projectName: [''], rating: [5], review: ['', [Validators.required, Validators.minLength(10)]], website: [''] });
  ngOnInit() { this.api.testimonials().subscribe((t) => (this.items = t)); if (!this.embedded) this.seo.set({ title: 'Testimonials', description: 'Client reviews and testimonials.' }); }
  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); this.ok = false; this.msg = 'Please add your name and a review (10+ characters).'; return; }
    this.api.submitTestimonial({ ...this.form.getRawValue(), ts: this.ts }).subscribe({
      next: (r) => { this.ok = true; this.msg = r.message; this.form.reset({ rating: 5 }); },
      error: (e) => { this.ok = false; this.msg = e.error?.message || 'Could not submit review.'; },
    });
  }
}
