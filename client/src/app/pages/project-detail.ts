import { Component, Input, OnChanges, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Project } from '../core/models';
import { ImgPipe } from '../core/img.pipe';
import { SeoService } from '../core/seo.service';
import { LightboxComponent } from '../shared/lightbox.component';
import { ProjectCardComponent } from '../shared/project-card.component';

@Component({
  selector: 'app-project-detail-page',
  imports: [RouterLink, DatePipe, ImgPipe, LightboxComponent, ProjectCardComponent],
  template: `
  <section class="section page-top"><div class="container">
    @if (p) {
      <a routerLink="/portfolio" class="small"><i class="bi bi-arrow-left"></i> All projects</a>
      <span class="eyebrow d-block mt-3">{{ p.category }}</span>
      <h1 class="section-title">{{ p.title }}</h1>
      <p class="lead text-muted mt-2" style="max-width:760px">{{ p.shortDescription }}</p>
      <div class="d-flex flex-wrap gap-2 my-4">
        @if (p.liveUrl) { <a class="btn btn-accent" [href]="p.liveUrl" target="_blank" rel="noopener">Live Project <i class="bi bi-box-arrow-up-right"></i></a> }
        @if (p.githubUrl) { <a class="btn btn-ghost" [href]="p.githubUrl" target="_blank" rel="noopener"><i class="bi bi-github"></i> Source</a> }
      </div>
      <div class="row g-4 mb-5">
        <div class="col-lg-8">
          <button type="button" class="p-0 border-0 bg-transparent w-100" (click)="open(0)" aria-label="Open image gallery"><img class="w-100 rounded-4" style="box-shadow:var(--shadow)" [src]="p.images[0] | img" [alt]="p.title + ' main screenshot'" /></button>
          <div class="row g-3 mt-1">@for (img of p.images.slice(1); track img; let i = $index) {
            <div class="col-6"><button type="button" class="p-0 border-0 bg-transparent w-100" (click)="open(i + 1)" [attr.aria-label]="'Open screenshot ' + (i + 2)"><img class="w-100 rounded-4" [src]="img | img" [alt]="p.title + ' screenshot ' + (i + 2)" loading="lazy" /></button></div> }</div>
        </div>
        <div class="col-lg-4"><div class="card-x p-4" style="position:sticky;top:100px">
          <h2 class="h6 text-uppercase text-muted">Project Info</h2>
          @if (p.client) { <p class="mb-2"><strong>Client</strong><br>{{ p.client }}</p> }
          <p class="mb-2"><strong>Completed</strong><br>{{ p.completedAt | date: 'MMMM y' }}</p>
          <p class="mb-2"><strong>Category</strong><br>{{ p.category }}</p>
          <strong>Technologies</strong><div class="mt-1">@for (t of p.technologies; track t) { <span class="chip">{{ t }}</span> }</div>
        </div></div>
      </div>
      <div class="row g-4">
        @if (p.overview) { <div class="col-12"><div class="card-x p-4"><h2 class="h4">Project Overview</h2><p class="text-muted mb-0">{{ p.overview }}</p></div></div> }
        @if (p.objectives.length) { <div class="col-md-6"><div class="card-x p-4"><h2 class="h5">Objectives</h2><ul class="check-list mb-0">@for (o of p.objectives; track o) { <li>{{ o }}</li> }</ul></div></div> }
        @if (p.requirements.length) { <div class="col-md-6"><div class="card-x p-4"><h2 class="h5">Client Requirements</h2><ul class="check-list mb-0">@for (o of p.requirements; track o) { <li>{{ o }}</li> }</ul></div></div> }
        @if (p.process.length) { <div class="col-12"><div class="card-x p-4"><h2 class="h5">Design Process</h2><ol class="mb-0 text-muted">@for (o of p.process; track o) { <li class="mb-1">{{ o }}</li> }</ol></div></div> }
        @if (p.challenges.length) { <div class="col-12"><div class="card-x p-4"><h2 class="h5">Challenges & Solutions</h2>
          @for (c of p.challenges; track c.challenge) { <div class="row mb-2"><div class="col-md-6"><strong class="text-danger">Challenge</strong><p class="text-muted">{{ c.challenge }}</p></div><div class="col-md-6"><strong class="text-success">Solution</strong><p class="text-muted">{{ c.solution }}</p></div></div> }</div></div> }
        @if (p.results.length) { <div class="col-12"><div class="card-x p-4"><h2 class="h5">Final Results</h2><ul class="check-list mb-0">@for (o of p.results; track o) { <li>{{ o }}</li> }</ul></div></div> }
      </div>
      @if (related.length) {
        <h2 class="h3 mt-5 mb-4">Related Projects</h2>
        <div class="row g-4">@for (r of related; track r._id) { <div class="col-md-4"><app-project-card [p]="r" /></div> }</div>
      }
      @if (lb >= 0) { <app-lightbox [images]="p.images" [(index)]="lb" (closed)="lb = -1" /> }
    } @else if (notFound) { <h1>Project not found</h1><a routerLink="/portfolio">Back to portfolio</a> }
  </div></section>`,
})
export class ProjectDetailPage implements OnChanges {
  @Input() slug = '';
  private api = inject(ApiService); private seo = inject(SeoService);
  p?: Project; related: Project[] = []; lb = -1; notFound = false;
  open(i: number) { this.lb = i; }
  ngOnChanges() {
    this.p = undefined; this.notFound = false;
    this.api.project(this.slug).subscribe({
      next: (r) => {
        this.p = r.project; this.related = r.related;
        this.seo.set({ title: r.project.title, description: r.project.shortDescription, image: r.project.thumbnail, type: 'article' });
      },
      error: () => (this.notFound = true),
    });
  }
}
