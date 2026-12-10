import { Component, Input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Project } from '../core/models';
import { ImgPipe } from '../core/img.pipe';

@Component({
  selector: 'app-project-card',
  imports: [RouterLink, DatePipe, ImgPipe],
  template: `
    <article class="card-x hoverable project-card d-flex flex-column">
      <a class="thumb d-block" [routerLink]="['/portfolio', p.slug]" [attr.aria-label]="'View ' + p.title">
        <img [src]="p.thumbnail | img" [alt]="p.title + ' thumbnail'" loading="lazy" width="600" height="400" />
        <div class="overlay">
          @if (p.liveUrl) { <a class="btn btn-sm btn-light" [href]="p.liveUrl" target="_blank" rel="noopener" (click)="$event.stopPropagation()">Live Demo</a> }
          @if (p.githubUrl) { <a class="btn btn-sm btn-light" [href]="p.githubUrl" target="_blank" rel="noopener" (click)="$event.stopPropagation()"><i class="bi bi-github"></i> GitHub</a> }
        </div>
      </a>
      <div class="p-4 d-flex flex-column flex-grow-1">
        <div class="d-flex justify-content-between small mb-2"><span class="eyebrow mb-0">{{ p.category }}</span><span class="text-muted">{{ p.completedAt | date: 'MMM y' }}</span></div>
        <h3 class="h5 fw-bold">{{ p.title }}</h3>
        <p class="text-muted small flex-grow-1">{{ p.shortDescription }}</p>
        <div class="mb-3">@for (t of p.technologies; track t) {<span class="chip outline">{{ t }}</span>}</div>
        <div class="d-flex gap-2 flex-wrap">
          <a class="btn btn-accent btn-sm" [routerLink]="['/portfolio', p.slug]">View Details</a>
          @if (p.liveUrl) { <a class="btn btn-ghost btn-sm" [href]="p.liveUrl" target="_blank" rel="noopener">Live Demo <i class="bi bi-box-arrow-up-right"></i></a> }
          @if (p.githubUrl) { <a class="btn btn-ghost btn-sm" [href]="p.githubUrl" target="_blank" rel="noopener" aria-label="GitHub repository"><i class="bi bi-github"></i></a> }
        </div>
      </div>
    </article>`,
})
export class ProjectCardComponent { @Input({ required: true }) p!: Project; }
