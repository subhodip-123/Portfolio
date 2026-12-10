import { Component, Input, OnChanges, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminApi } from './admin-api.service';
import { Field, RESOURCES, ResourceConfig } from './resource-config';
import { ImgPipe } from '../core/img.pipe';

const pad = (n: number) => String(n).padStart(2, '0');
const toDate = (v: any) => (v ? new Date(v).toISOString().slice(0, 10) : '');
const toLocal = (v: any) => { if (!v) return ''; const d = new Date(v); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`; };

@Component({
  selector: 'app-resource-admin',
  imports: [FormsModule, DatePipe, ImgPipe],
  template: `
  @if (cfg) {
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h1 class="h3 mb-0">{{ cfg.title }}</h1>
      @if (!editing) { <button class="btn btn-accent btn-sm" (click)="add()"><i class="bi bi-plus-lg"></i> Add {{ cfg.singular }}</button> }
    </div>
    @if (flash) { <div class="alert-x ok mb-3" role="status">{{ flash }}</div> }

    @if (!editing) {
      <div class="card-x p-2" style="overflow-x:auto">
        <table class="table-x">
          <thead><tr>@for (c of cfg.columns; track c.key) { <th>{{ c.label }}</th> }<th></th></tr></thead>
          <tbody>
            @for (i of items; track i._id) {
              <tr>
                @for (c of cfg.columns; track c.key) {
                  <td>@switch (c.type) {
                    @case ('bool') { <i class="bi" [class.bi-check-circle-fill]="i[c.key]" [class.text-success]="i[c.key]" [class.bi-dash-circle]="!i[c.key]" [class.text-muted]="!i[c.key]"></i> }
                    @case ('date') { {{ i[c.key] | date: 'mediumDate' }} }
                    @case ('image') { @if (i[c.key]) { <img [src]="i[c.key] | img" alt="" width="56" height="40" style="object-fit:cover;border-radius:8px" /> } }
                    @case ('badge') { <span class="badge-x" [class]="badge(i[c.key])">{{ i[c.key] }}</span> }
                    @default { {{ i[c.key] }} } }</td>
                }
                <td class="text-nowrap text-end">
                  @for (q of cfg.quick || []; track q.label) { @if (!q.when || q.when(i)) { <button class="btn btn-ghost btn-sm me-1" (click)="quick(i, q.patch)">{{ q.label }}</button> } }
                  <button class="btn btn-ghost btn-sm me-1" (click)="edit(i)">Edit</button><button class="btn btn-ghost btn-sm text-danger" (click)="remove(i)">Delete</button>
                </td>
              </tr>
            } @empty { <tr><td [attr.colspan]="cfg.columns.length + 1" class="text-muted p-4">Nothing here yet.</td></tr> }
          </tbody>
        </table>
      </div>
    } @else {
      <form class="card-x p-4" (ngSubmit)="save()">
        <h2 class="h5 mb-3">{{ id ? 'Edit' : 'New' }} {{ cfg.singular }}</h2>
        <div class="row g-3">
          @for (fl of cfg.fields; track fl.key) {
            <div [class]="fl.wide || fl.type === 'images' || fl.type === 'rich' ? 'col-12' : 'col-md-6'">
              @if (fl.type !== 'bool') { <label class="form-label" [attr.for]="'f-' + fl.key">{{ fl.label }}{{ fl.required ? ' *' : '' }}</label> }
              @switch (fl.type) {
                @case ('textarea') { <textarea class="form-control" rows="3" [id]="'f-' + fl.key" [name]="fl.key" [(ngModel)]="form[fl.key]" [required]="!!fl.required"></textarea> }
                @case ('rich') { <textarea class="form-control font-monospace" rows="10" [id]="'f-' + fl.key" [name]="fl.key" [(ngModel)]="form[fl.key]"></textarea> }
                @case ('number') { <input type="number" class="form-control" [id]="'f-' + fl.key" [name]="fl.key" [(ngModel)]="form[fl.key]" /> }
                @case ('date') { <input type="date" class="form-control" [id]="'f-' + fl.key" [name]="fl.key" [(ngModel)]="form[fl.key]" [required]="!!fl.required" /> }
                @case ('datetime') { <input type="datetime-local" class="form-control" [id]="'f-' + fl.key" [name]="fl.key" [(ngModel)]="form[fl.key]" /> }
                @case ('select') { <select class="form-select" [id]="'f-' + fl.key" [name]="fl.key" [(ngModel)]="form[fl.key]"><option value="">—</option>@for (o of fl.options; track o) { <option [value]="o">{{ o }}</option> }</select> }
                @case ('bool') { <div class="form-check form-switch pt-4"><input class="form-check-input" type="checkbox" role="switch" [id]="'f-' + fl.key" [name]="fl.key" [(ngModel)]="form[fl.key]" /><label class="form-check-label" [attr.for]="'f-' + fl.key">{{ fl.label }}</label></div> }
                @case ('list') { <textarea class="form-control" rows="4" [id]="'f-' + fl.key" [name]="fl.key" [(ngModel)]="form[fl.key]"></textarea> }
                @case ('pairs') { <textarea class="form-control" rows="4" [id]="'f-' + fl.key" [name]="fl.key" [(ngModel)]="form[fl.key]"></textarea> }
                @case ('image') {
                  <div class="d-flex gap-2 align-items-center">
                    @if (form[fl.key]) { <img [src]="form[fl.key] | img" alt="" width="64" height="48" style="object-fit:cover;border-radius:8px" /> }
                    <input class="form-control" [id]="'f-' + fl.key" [name]="fl.key" [(ngModel)]="form[fl.key]" placeholder="Image URL or upload" />
                    <label class="btn btn-ghost btn-sm mb-0 text-nowrap">Upload<input type="file" hidden accept="image/*" (change)="upload($event, fl)" /></label>
                  </div> }
                @case ('images') {
                  <div class="d-flex flex-wrap gap-2 mb-2">@for (u of imgs(fl.key); track u; let n = $index) { <div class="position-relative"><img [src]="u | img" alt="" width="96" height="64" style="object-fit:cover;border-radius:10px" />
                    <button type="button" class="btn btn-sm btn-danger position-absolute top-0 end-0 p-0 px-1" (click)="dropImg(fl.key, n)" aria-label="Remove image">×</button></div> }</div>
                  <label class="btn btn-ghost btn-sm">Upload screenshots<input type="file" hidden accept="image/*" multiple (change)="uploadMany($event, fl)" /></label> }
                @default { <input class="form-control" [id]="'f-' + fl.key" [name]="fl.key" [(ngModel)]="form[fl.key]" [required]="!!fl.required" /> }
              }
              @if (fl.help) { <div class="form-text">{{ fl.help }}</div> }
            </div>
          }
        </div>
        @if (resource === 'posts' && comments.length) {
          <h3 class="h6 mt-4">Comments</h3>
          @for (c of comments; track c._id) { <div class="card-x p-2 mb-1 d-flex justify-content-between align-items-center gap-2"><span class="small"><strong>{{ c.name }}</strong>: {{ c.message }}</span>
            <button type="button" class="btn btn-ghost btn-sm" (click)="moderate(c)">{{ c.approved ? 'Unapprove' : 'Approve' }}</button></div> }
        }
        @if (error) { <div class="alert-x err mt-3" role="alert">{{ error }}</div> }
        <div class="mt-4 d-flex gap-2"><button class="btn btn-accent" [disabled]="busy">{{ busy ? 'Saving…' : 'Save' }}</button><button type="button" class="btn btn-ghost" (click)="editing = false">Cancel</button></div>
      </form>
    }
  }`,
})
export class ResourceAdminPage implements OnChanges {
  @Input() resource = '';
  private api = inject(AdminApi);
  cfg?: ResourceConfig; items: any[] = []; editing = false; id = ''; form: any = {}; comments: any[] = [];
  flash = ''; error = ''; busy = false;
  ngOnChanges() { this.cfg = RESOURCES[this.resource]; this.editing = false; this.flash = ''; if (this.cfg) this.load(); }
  load() { this.api.list(this.cfg!.endpoint).subscribe((x) => (this.items = x)); }
  badge(s: string) { return ({ published: 'green', approved: 'green', pending: 'amber', scheduled: 'blue', draft: '', hidden: 'red' } as any)[s] || ''; }
  add() { this.id = ''; this.error = ''; this.comments = []; this.form = this.toForm({ ...(this.cfg!.defaults || {}) }); this.editing = true; }
  edit(i: any) { this.id = i._id; this.error = ''; this.comments = i.comments || []; this.form = this.toForm(structuredClone(i)); this.editing = true; }
  private toForm(m: any) {
    for (const f of this.cfg!.fields) {
      const v = m[f.key];
      if (f.type === 'list') m[f.key] = (v || []).join('\n');
      else if (f.type === 'pairs') m[f.key] = (v || []).map((p: any) => `${p.challenge} || ${p.solution}`).join('\n');
      else if (f.type === 'date') m[f.key] = toDate(v);
      else if (f.type === 'datetime') m[f.key] = toLocal(v);
      else if (f.type === 'images') m[f.key] = v || [];
    }
    return m;
  }
  private fromForm() {
    const out: any = {};
    const lines = (s: string) => String(s || '').split('\n').map((x) => x.trim()).filter(Boolean);
    for (const f of this.cfg!.fields) {
      const v = this.form[f.key];
      if (f.type === 'list') out[f.key] = lines(v);
      else if (f.type === 'pairs') out[f.key] = lines(v).map((l) => { const [c, ...s] = l.split('||'); return { challenge: c.trim(), solution: s.join('||').trim() }; });
      else if (f.type === 'date' || f.type === 'datetime') out[f.key] = v ? new Date(v).toISOString() : null;
      else if (f.type === 'number') out[f.key] = v === '' || v === null || v === undefined ? undefined : +v;
      else out[f.key] = v ?? (f.type === 'bool' ? false : '');
    }
    return out;
  }
  save() {
    this.busy = true; this.error = '';
    const body = this.fromForm();
    const req = this.id ? this.api.update(this.cfg!.endpoint, this.id, body) : this.api.create(this.cfg!.endpoint, body);
    req.subscribe({
      next: () => { this.busy = false; this.editing = false; this.flash = 'Saved.'; this.load(); },
      error: (e) => { this.busy = false; this.error = e.error?.message || 'Could not save.'; },
    });
  }
  quick(i: any, patch: any) { this.api.update(this.cfg!.endpoint, i._id, patch).subscribe(() => { this.flash = 'Updated.'; this.load(); }); }
  remove(i: any) { if (confirm(`Delete this ${this.cfg!.singular}? This cannot be undone.`)) this.api.remove(this.cfg!.endpoint, i._id).subscribe(() => { this.flash = 'Deleted.'; this.load(); }); }
  imgs(k: string): string[] { return this.form[k] || []; }
  dropImg(k: string, n: number) { this.form[k] = this.imgs(k).filter((_, i) => i !== n); }
  upload(ev: Event, f: Field) {
    const file = (ev.target as HTMLInputElement).files?.[0]; if (!file) return;
    this.api.upload(file).subscribe({ next: (r) => (this.form[f.key] = r.url), error: (e) => (this.error = e.error?.message || 'Upload failed') });
  }
  uploadMany(ev: Event, f: Field) {
    const files = Array.from((ev.target as HTMLInputElement).files || []);
    files.forEach((file) => this.api.upload(file).subscribe({ next: (r) => (this.form[f.key] = [...this.imgs(f.key), r.url]), error: (e) => (this.error = e.error?.message || 'Upload failed') }));
  }
  moderate(c: any) { this.api.moderateComment(this.id, c._id, !c.approved).subscribe((p) => (this.comments = p.comments)); }
}
