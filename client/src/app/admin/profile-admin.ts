import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminApi } from './admin-api.service';
import { ImgPipe } from '../core/img.pipe';

@Component({
  selector: 'app-profile-admin',
  imports: [FormsModule, ImgPipe],
  template: `
  <h1 class="h3 mb-3">Profile & Site Settings</h1>
  @if (p) {
    <form (ngSubmit)="save()" class="card-x p-4">
      <div class="row g-3">
        <div class="col-md-6"><label class="form-label" for="p1">Full name</label><input id="p1" class="form-control" name="name" [(ngModel)]="p.name" /></div>
        <div class="col-md-6"><label class="form-label" for="p2">Brand / logo text</label><input id="p2" class="form-control" name="brand" [(ngModel)]="p.brand" /></div>
        <div class="col-md-6"><label class="form-label" for="p3">Professional title</label><input id="p3" class="form-control" name="title" [(ngModel)]="p.title" /><div class="form-text">Use “&amp;” to split the headline, e.g. Creative Developer &amp; UI Designer</div></div>
        <div class="col-md-6"><label class="form-label" for="p4">Animated roles (one per line)</label><textarea id="p4" rows="3" class="form-control" name="roles" [(ngModel)]="roles"></textarea></div>
        <div class="col-12"><label class="form-label" for="p5">Hero tagline</label><textarea id="p5" rows="2" class="form-control" name="tagline" [(ngModel)]="p.tagline"></textarea></div>
        <div class="col-12"><label class="form-label" for="p6">Short introduction</label><textarea id="p6" rows="2" class="form-control" name="intro" [(ngModel)]="p.intro"></textarea></div>
        <div class="col-12"><label class="form-label" for="p7">About paragraphs (one per line)</label><textarea id="p7" rows="5" class="form-control" name="bio" [(ngModel)]="bio"></textarea></div>
        <div class="col-md-6"><label class="form-label" for="p8">Work philosophy</label><textarea id="p8" rows="3" class="form-control" name="philosophy" [(ngModel)]="p.philosophy"></textarea></div>
        <div class="col-md-6"><label class="form-label" for="p9">Career objectives</label><textarea id="p9" rows="3" class="form-control" name="objectives" [(ngModel)]="p.objectives"></textarea></div>
        <div class="col-md-6"><label class="form-label" for="p10">Interests (one per line)</label><textarea id="p10" rows="3" class="form-control" name="interests" [(ngModel)]="interests"></textarea></div>
        <div class="col-md-6"><label class="form-label" for="p11">Career journey (one per line: year || title || text)</label><textarea id="p11" rows="3" class="form-control" name="journey" [(ngModel)]="journey"></textarea></div>

        <div class="col-md-6"><label class="form-label" for="ph">Profile picture</label>
          <div class="d-flex gap-2 align-items-center">@if (p.photo) { <img [src]="p.photo | img" alt="" width="56" height="56" style="object-fit:cover;border-radius:50%" /> }
            <input id="ph" class="form-control" name="photo" [(ngModel)]="p.photo" /><label class="btn btn-ghost btn-sm mb-0">Upload<input type="file" hidden accept="image/*" (change)="up($event, 'photo')" /></label></div></div>
        <div class="col-md-6"><label class="form-label" for="rs">Resume (PDF/DOC) — leave empty to auto-generate a PDF</label>
          <div class="d-flex gap-2"><input id="rs" class="form-control" name="resumeUrl" [(ngModel)]="p.resumeUrl" /><label class="btn btn-ghost btn-sm mb-0">Upload<input type="file" hidden accept=".pdf,.doc,.docx" (change)="up($event, 'resumeUrl')" /></label></div></div>
        <div class="col-md-6"><label class="form-label" for="br">Service brochure (PDF) — empty = auto-generated</label>
          <div class="d-flex gap-2"><input id="br" class="form-control" name="brochureUrl" [(ngModel)]="p.brochureUrl" /><label class="btn btn-ghost btn-sm mb-0">Upload<input type="file" hidden accept=".pdf" (change)="up($event, 'brochureUrl')" /></label></div></div>

        <div class="col-md-4"><label class="form-label" for="c1">Email</label><input id="c1" class="form-control" name="email" [(ngModel)]="p.email" /></div>
        <div class="col-md-4"><label class="form-label" for="c2">Phone</label><input id="c2" class="form-control" name="phone" [(ngModel)]="p.phone" /></div>
        <div class="col-md-4"><label class="form-label" for="c3">WhatsApp number (digits, with country code)</label><input id="c3" class="form-control" name="whatsapp" [(ngModel)]="p.whatsapp" /></div>
        <div class="col-md-4"><label class="form-label" for="c4">Location</label><input id="c4" class="form-control" name="location" [(ngModel)]="p.location" /></div>
        <div class="col-md-4"><label class="form-label" for="c5">Calendly URL</label><input id="c5" class="form-control" name="calendlyUrl" [(ngModel)]="p.calendlyUrl" /></div>
        <div class="col-md-4"><label class="form-label" for="c6">Google Analytics ID (G-XXXXXXX)</label><input id="c6" class="form-control" name="gaId" [(ngModel)]="p.gaId" /></div>
        <div class="col-12"><label class="form-label" for="c7">Google Maps embed URL (https://www.google.com/maps/embed?…)</label><input id="c7" class="form-control" name="mapEmbedUrl" [(ngModel)]="p.mapEmbedUrl" /></div>

        <div class="col-md-8"><label class="form-label" for="a1">Availability message</label><input id="a1" class="form-control" name="avtext" [(ngModel)]="p.availability.text" /></div>
        <div class="col-md-4"><div class="form-check form-switch pt-4"><input class="form-check-input" type="checkbox" role="switch" id="a2" name="avail" [(ngModel)]="p.availability.available" /><label class="form-check-label" for="a2">Available for freelance work</label></div></div>

        <div class="col-12"><h2 class="h6">Statistics (animated counters)</h2></div>
        <div class="col-6 col-md-3"><label class="form-label" for="s1">Years of experience</label><input id="s1" type="number" class="form-control" name="s1" [(ngModel)]="p.stats.yearsExperience" /></div>
        <div class="col-6 col-md-3"><label class="form-label" for="s2">Projects completed</label><input id="s2" type="number" class="form-control" name="s2" [(ngModel)]="p.stats.projectsCompleted" /></div>
        <div class="col-6 col-md-3"><label class="form-label" for="s3">Happy clients</label><input id="s3" type="number" class="form-control" name="s3" [(ngModel)]="p.stats.happyClients" /></div>
        <div class="col-6 col-md-3"><label class="form-label" for="s4">Technologies used</label><input id="s4" type="number" class="form-control" name="s4" [(ngModel)]="p.stats.technologies" /></div>

        <div class="col-12"><h2 class="h6">Social links</h2>
          @for (s of p.socials; track $index; let i = $index) {
            <div class="row g-2 mb-2"><div class="col-md-3"><input class="form-control" [name]="'sn' + i" [(ngModel)]="s.name" placeholder="Name" aria-label="Social name" /></div>
              <div class="col-md-5"><input class="form-control" [name]="'su' + i" [(ngModel)]="s.url" placeholder="https://…" aria-label="Social URL" /></div>
              <div class="col-md-3"><input class="form-control" [name]="'si' + i" [(ngModel)]="s.icon" placeholder="bi-github" aria-label="Icon class" /></div>
              <div class="col-md-1"><button type="button" class="btn btn-ghost btn-sm w-100" (click)="p.socials.splice(i, 1)" aria-label="Remove link">×</button></div></div> }
          <button type="button" class="btn btn-ghost btn-sm" (click)="p.socials.push({ name: '', url: '', icon: 'bi-link-45deg' })">+ Add link</button></div>
      </div>
      @if (msg) { <div class="alert-x mt-3" [class.ok]="ok" [class.err]="!ok" role="status">{{ msg }}</div> }
      <button class="btn btn-accent mt-4" [disabled]="busy">Save changes</button>
    </form>
  }`,
})
export class ProfileAdminPage implements OnInit {
  private api = inject(AdminApi);
  p: any; roles = ''; bio = ''; interests = ''; journey = ''; msg = ''; ok = true; busy = false;
  ngOnInit() {
    this.api.profile().subscribe((p) => {
      p.availability ||= { available: true, text: '' }; p.stats ||= {}; p.socials ||= [];
      this.roles = (p.heroRoles || []).join('\n'); this.bio = (p.bio || []).join('\n'); this.interests = (p.interests || []).join('\n');
      this.journey = (p.journey || []).map((j: any) => `${j.year} || ${j.title} || ${j.text}`).join('\n');
      this.p = p;
    });
  }
  private lines(s: string) { return s.split('\n').map((x) => x.trim()).filter(Boolean); }
  up(ev: Event, key: string) {
    const f = (ev.target as HTMLInputElement).files?.[0]; if (!f) return;
    this.api.upload(f).subscribe({ next: (r) => (this.p[key] = r.url), error: (e) => { this.ok = false; this.msg = e.error?.message || 'Upload failed'; } });
  }
  save() {
    this.busy = true;
    const body = { ...this.p, heroRoles: this.lines(this.roles), bio: this.lines(this.bio), interests: this.lines(this.interests),
      journey: this.lines(this.journey).map((l) => { const [year, title, ...t] = l.split('||'); return { year: year?.trim(), title: title?.trim(), text: t.join('||').trim() }; }) };
    this.api.saveProfile(body).subscribe({
      next: () => { this.busy = false; this.ok = true; this.msg = 'Profile saved.'; },
      error: (e) => { this.busy = false; this.ok = false; this.msg = e.error?.message || 'Save failed'; },
    });
  }
}
