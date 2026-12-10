import { Component, Input, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../core/api.service';

const SERVICES = ['Website Design', 'Website Development', 'Frontend Development', 'Backend Development', 'UI/UX Design', 'Responsive Website Design',
  'PSD to HTML Conversion', 'Figma to HTML Conversion', 'Landing Page Development', 'E-commerce Website Development', 'Website Redesign',
  'Website Maintenance', 'Branding & Graphic Design', 'SEO Optimization', 'Other'];

@Component({
  selector: 'app-enquiry-form',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()" novalidate class="card-x p-4 p-md-5">
      <div class="row g-3">
        <div class="col-md-6">
          <label class="form-label" for="f-name">Full Name *</label>
          <input id="f-name" class="form-control" formControlName="name" autocomplete="name" [class.is-invalid]="bad('name')" />
          @if (bad('name')) { <div class="invalid-msg">Please enter your name.</div> }
        </div>
        <div class="col-md-6">
          <label class="form-label" for="f-email">Email Address *</label>
          <input id="f-email" type="email" class="form-control" formControlName="email" autocomplete="email" [class.is-invalid]="bad('email')" />
          @if (bad('email')) { <div class="invalid-msg">Please enter a valid email address.</div> }
        </div>
        <div class="col-md-6">
          <label class="form-label" for="f-phone">Phone Number</label>
          <input id="f-phone" class="form-control" formControlName="phone" autocomplete="tel" [class.is-invalid]="bad('phone')" />
          @if (bad('phone')) { <div class="invalid-msg">Only digits, spaces, + - ( ) allowed.</div> }
        </div>
        <div class="col-md-6">
          <label class="form-label" for="f-company">Company Name (optional)</label>
          <input id="f-company" class="form-control" formControlName="company" autocomplete="organization" />
        </div>
        <div class="col-md-4">
          <label class="form-label" for="f-service">Service Required</label>
          <select id="f-service" class="form-select" formControlName="service"><option value="">Select…</option>@for (s of services; track s) {<option>{{ s }}</option>}</select>
        </div>
        <div class="col-md-4">
          <label class="form-label" for="f-budget">Project Budget</label>
          <select id="f-budget" class="form-select" formControlName="budget"><option value="">Select…</option>@for (b of budgets; track b) {<option>{{ b }}</option>}</select>
        </div>
        <div class="col-md-4">
          <label class="form-label" for="f-time">Project Timeline</label>
          <select id="f-time" class="form-select" formControlName="timeline"><option value="">Select…</option>@for (t of timelines; track t) {<option>{{ t }}</option>}</select>
        </div>
        <div class="col-12">
          <label class="form-label" for="f-msg">Message *</label>
          <textarea id="f-msg" rows="5" class="form-control" formControlName="message" [class.is-invalid]="bad('message')"></textarea>
          @if (bad('message')) { <div class="invalid-msg">Please tell me a little about your project (10+ characters).</div> }
        </div>
        <div class="col-12">
          <label class="form-label" for="f-file">Attachment (optional – PDF, DOC, image or ZIP, max 5 MB)</label>
          <input id="f-file" type="file" class="form-control" (change)="file = $any($event.target).files[0]" accept=".pdf,.doc,.docx,.zip,image/*" />
        </div>
        <!-- honeypot: humans never see this -->
        <div class="hp" aria-hidden="true"><label>Website <input tabindex="-1" autocomplete="off" formControlName="website" /></label></div>
        <div class="col-12">
          @if (state === 'ok') { <div class="alert-x ok mb-3" role="status"><i class="bi bi-check-circle"></i> {{ msg }}</div> }
          @if (state === 'err') { <div class="alert-x err mb-3" role="alert"><i class="bi bi-exclamation-circle"></i> {{ msg }}</div> }
          <button class="btn btn-accent btn-lg" [disabled]="state === 'sending'">
            @if (state === 'sending') { <span class="spinner-border spinner-border-sm me-2"></span>Sending… } @else { <i class="bi bi-send me-2"></i>{{ button }} }
          </button>
        </div>
      </div>
    </form>`,
})
export class EnquiryFormComponent implements OnInit {
  @Input() type: 'contact' | 'hire' | 'proposal' | 'onboarding' = 'contact';
  @Input() button = 'Send Message';
  @Input() set service(v: string | undefined) { if (v) this.form.patchValue({ service: v }); }
  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  services = SERVICES;
  budgets = ['Under $500', '$500 – $1,000', '$1,000 – $3,000', '$3,000 – $10,000', '$10,000+', 'Not sure yet'];
  timelines = ['ASAP', '1–2 weeks', '1 month', '2–3 months', 'Flexible'];
  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.pattern(/^[0-9+()\-\s]{0,25}$/)]],
    company: [''], service: [''], budget: [''], timeline: [''],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(4000)]],
    website: [''],
  });
  file?: File;
  state: 'idle' | 'sending' | 'ok' | 'err' = 'idle';
  msg = '';
  private ts = 0;
  ngOnInit() { this.ts = Date.now(); }
  bad(c: string) { const x = this.form.get(c)!; return x.invalid && (x.touched || x.dirty); }
  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    if (this.file && this.file.size > 5 * 1024 * 1024) { this.state = 'err'; this.msg = 'Attachment must be 5 MB or smaller.'; return; }
    this.state = 'sending';
    const send = (attachment?: string) =>
      this.api.submitEnquiry({ ...this.form.getRawValue(), type: this.type, attachment, ts: this.ts }).subscribe({
        next: (r) => { this.state = 'ok'; this.msg = r.message; this.form.reset(); this.file = undefined; this.ts = Date.now(); },
        error: (e) => { this.state = 'err'; this.msg = e.error?.message || 'Something went wrong. Please try again.'; },
      });
    if (this.file) {
      this.api.uploadAttachment(this.file).subscribe({ next: (r) => send(r.url), error: (e) => { this.state = 'err'; this.msg = e.error?.message || 'Attachment upload failed.'; } });
    } else send();
  }
}
