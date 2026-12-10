import { Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminApi } from './admin-api.service';
import { API_ORIGIN } from '../core/config';

@Component({
  selector: 'app-enquiries-admin',
  imports: [DatePipe, FormsModule],
  template: `
  <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
    <h1 class="h3 mb-0">Enquiries</h1>
    <div class="d-flex gap-2"><select class="form-select form-select-sm" [(ngModel)]="filter" (ngModelChange)="load()" aria-label="Filter by status"><option value="">All statuses</option>@for (s of statuses; track s) { <option>{{ s }}</option> }</select>
      <button class="btn btn-ghost btn-sm text-nowrap" (click)="export()"><i class="bi bi-download"></i> Export CSV</button></div>
  </div>
  <div class="row g-3">
    <div class="col-lg-5"><div class="card-x p-2" style="max-height:75vh;overflow:auto">
      @for (e of items; track e._id) {
        <button class="w-100 text-start border-0 bg-transparent p-3 rounded-3" [style.background]="sel?._id === e._id ? 'color-mix(in srgb, var(--accent) 10%, transparent)' : ''" (click)="select(e)">
          <div class="d-flex justify-content-between"><strong>{{ e.name }}</strong><span class="badge-x" [class]="badge(e.status)">{{ e.status }}</span></div>
          <div class="small text-muted">{{ e.type }} · {{ e.service || 'General' }} · {{ e.createdAt | date: 'short' }}</div>
          <div class="small text-truncate">{{ e.message }}</div></button>
      } @empty { <p class="p-3 text-muted mb-0">No enquiries.</p> }
    </div></div>
    <div class="col-lg-7">
      @if (sel) {
        <div class="card-x p-4">
          <div class="d-flex justify-content-between align-items-start gap-2">
            <div><h2 class="h5 mb-1">{{ sel.name }}</h2><a [href]="'mailto:' + sel.email">{{ sel.email }}</a> @if (sel.phone) { · {{ sel.phone }} }</div>
            <select class="form-select form-select-sm w-auto" [ngModel]="sel.status" (ngModelChange)="setStatus($event)" aria-label="Status">@for (s of statuses; track s) { <option>{{ s }}</option> }</select>
          </div>
          <dl class="row small mt-3 mb-2">
            <dt class="col-4 text-muted">Type</dt><dd class="col-8">{{ sel.type }}</dd>
            <dt class="col-4 text-muted">Company</dt><dd class="col-8">{{ sel.company || '—' }}</dd>
            <dt class="col-4 text-muted">Service</dt><dd class="col-8">{{ sel.service || '—' }}</dd>
            <dt class="col-4 text-muted">Budget</dt><dd class="col-8">{{ sel.budget || '—' }}</dd>
            <dt class="col-4 text-muted">Timeline</dt><dd class="col-8">{{ sel.timeline || '—' }}</dd>
            @if (sel.attachment) { <dt class="col-4 text-muted">Attachment</dt><dd class="col-8"><a [href]="origin + sel.attachment" target="_blank" rel="noopener">Download</a></dd> }
          </dl>
          <p style="white-space:pre-wrap">{{ sel.message }}</p>
          <hr style="border-color:var(--line)" />
          <h3 class="h6">Internal notes</h3>
          @for (n of sel.notes; track n._id) { <div class="small card-x p-2 mb-1">{{ n.text }} <span class="text-muted">· {{ n.createdAt | date: 'short' }}</span></div> }
          <div class="input-group mb-3"><input class="form-control" [(ngModel)]="note" placeholder="Add a note (only you can see it)" aria-label="New note" /><button class="btn btn-ghost" (click)="addNote()">Add</button></div>
          <h3 class="h6">Reply to customer</h3>
          @for (r of sel.replies; track r._id) { <div class="small card-x p-2 mb-1"><strong>{{ r.subject }}</strong> <span class="badge-x" [class]="r.sent ? 'green' : 'amber'">{{ r.sent ? 'emailed' : 'saved (SMTP not configured)' }}</span><div style="white-space:pre-wrap">{{ r.body }}</div></div> }
          <input class="form-control mb-2" [(ngModel)]="subject" placeholder="Subject" aria-label="Reply subject" />
          <textarea class="form-control mb-2" rows="4" [(ngModel)]="body" placeholder="Write your reply…" aria-label="Reply message"></textarea>
          @if (msg) { <div class="alert-x mb-2" [class.ok]="true">{{ msg }}</div> }
          <div class="d-flex gap-2"><button class="btn btn-accent btn-sm" (click)="reply()">Send reply</button><button class="btn btn-ghost btn-sm text-danger ms-auto" (click)="del()">Delete</button></div>
        </div>
      } @else { <div class="card-x p-5 text-center text-muted">Select an enquiry to view details.</div> }
    </div>
  </div>`,
})
export class EnquiriesAdminPage implements OnInit {
  private api = inject(AdminApi);
  origin = API_ORIGIN; items: any[] = []; sel: any; filter = ''; note = ''; subject = ''; body = ''; msg = '';
  statuses = ['new', 'in-progress', 'replied', 'closed', 'spam'];
  badge(s: string) { return ({ new: 'blue', 'in-progress': 'amber', replied: 'green', closed: '', spam: 'red' } as any)[s] || ''; }
  ngOnInit() { this.load(); }
  load() { this.api.enquiries(this.filter).subscribe((x) => { this.items = x; if (this.sel) this.sel = x.find((i) => i._id === this.sel._id) || null; }); }
  select(e: any) { this.sel = e; this.msg = ''; this.subject = `Re: your ${e.service || 'enquiry'}`; this.body = ''; }
  private replace(doc: any) { this.sel = doc; this.items = this.items.map((i) => (i._id === doc._id ? doc : i)); }
  setStatus(s: string) { this.api.setEnquiryStatus(this.sel._id, s).subscribe((d) => this.replace(d)); }
  addNote() { if (!this.note.trim()) return; this.api.addNote(this.sel._id, this.note).subscribe((d) => { this.replace(d); this.note = ''; }); }
  reply() {
    if (!this.subject || !this.body) return;
    this.api.reply(this.sel._id, this.subject, this.body).subscribe((r) => { this.replace(r.enquiry); this.body = ''; this.msg = r.emailSent ? 'Reply emailed.' : 'Reply saved, but email was not sent (configure SMTP in server/.env).'; });
  }
  del() { if (confirm('Delete this enquiry permanently?')) this.api.deleteEnquiry(this.sel._id).subscribe(() => { this.sel = null; this.load(); }); }
  export() {
    this.api.exportCsv().subscribe((b) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'enquiries.csv'; a.click(); URL.revokeObjectURL(a.href); });
  }
}
