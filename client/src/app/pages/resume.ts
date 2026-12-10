import { Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { forkJoin } from 'rxjs';
import { ApiService } from '../core/api.service';
import { Certification, Education, Experience, Profile, Skill } from '../core/models';
import { SeoService } from '../core/seo.service';
import { API } from '../core/config';

@Component({
  selector: 'app-resume-page',
  imports: [DatePipe],
  template: `
  <section class="section page-top"><div class="container" style="max-width:900px">
    @if (p) {
      <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div><h1 class="section-title">{{ p.name }}</h1><div class="text-primary fw-semibold">{{ p.title }}</div>
          <div class="small text-muted">{{ p.email }} · {{ p.phone }} · {{ p.location }}</div></div>
        <div class="d-flex gap-2"><a class="btn btn-accent" [href]="api + '/resume'"><i class="bi bi-download"></i> Download PDF</a><button class="btn btn-ghost" (click)="print()"><i class="bi bi-printer"></i> Print</button></div>
      </div>
      <div class="card-x p-4 p-md-5">
        <h2 class="h5 text-primary">Summary</h2><p class="text-muted">{{ p.intro }}</p>
        <h2 class="h5 text-primary mt-4">Experience</h2>
        @for (e of exp; track e._id) { <div class="mb-3"><strong>{{ e.title }}</strong> – {{ e.company }}<div class="small text-muted">{{ e.startDate | date: 'MMM y' }} – {{ e.current ? 'Present' : (e.endDate | date: 'MMM y') }}</div>
          <ul class="small text-muted mb-0">@for (r of e.achievements; track r) { <li>{{ r }}</li> }</ul></div> }
        <h2 class="h5 text-primary mt-4">Education</h2>
        @for (e of edu; track e._id) { <p class="mb-1"><strong>{{ e.degree }}</strong>, {{ e.institution }} <span class="text-muted small">({{ e.startYear }}–{{ e.endYear }})</span></p> }
        <h2 class="h5 text-primary mt-4">Skills</h2>
        @for (s of skills; track s._id) { <span class="chip">{{ s.name }}</span> }
        <h2 class="h5 text-primary mt-4">Certifications</h2>
        @for (c of certs; track c._id) { <p class="mb-1">{{ c.title }} – <span class="text-muted small">{{ c.issuer }}</span></p> }
      </div>
    }
  </div></section>`,
})
export class ResumePage implements OnInit {
  private a = inject(ApiService); private seo = inject(SeoService);
  api = API; p?: Profile; exp: Experience[] = []; edu: Education[] = []; skills: Skill[] = []; certs: Certification[] = [];
  ngOnInit() {
    forkJoin([this.a.profile(), this.a.experience(), this.a.education(), this.a.skills(), this.a.certifications()]).subscribe(([p, e, ed, s, c]) => {
      this.p = p; this.exp = e; this.edu = ed; this.skills = s; this.certs = c;
    });
    this.seo.set({ title: 'Resume / CV', description: 'Online resume with experience, education and skills. Download as PDF.' });
  }
  print() { window.print(); }
}
