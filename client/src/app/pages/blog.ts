import { Component, Input, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subject, debounceTime } from 'rxjs';
import { ApiService } from '../core/api.service';
import { Post } from '../core/models';
import { ImgPipe } from '../core/img.pipe';
import { SeoService } from '../core/seo.service';
import { SectionHeadComponent } from '../shared/section-head.component';

export const BLOG_CATEGORIES = ['Web Development', 'UI/UX Design', 'Frontend Development', 'Technology', 'Freelancing', 'Design Inspiration', 'Tutorials'];

@Component({
  selector: 'app-blog-page',
  imports: [RouterLink, DatePipe, FormsModule, ImgPipe, SectionHeadComponent],
  template: `
  <section class="section" [class.page-top]="!embedded" id="blog"><div class="container">
    <app-section-head eyebrow="Blog" title="Articles & tutorials" sub="Notes on web development, design and freelancing." [h1]="!embedded" />
    @if (!embedded) {
      <div class="row g-3 mb-4 align-items-center">
        <div class="col-lg-5"><label class="visually-hidden" for="blog-search">Search articles</label><input id="blog-search" class="form-control" type="search" placeholder="Search articles…" [(ngModel)]="search" (ngModelChange)="q$.next()" /></div>
        <div class="col-lg-7"><button class="filter-btn" [class.active]="!category" (click)="setCat('')">All</button>@for (c of cats; track c) { <button class="filter-btn" [class.active]="category === c" (click)="setCat(c)">{{ c }}</button> }</div>
      </div>
    }
    <div class="row g-4">
      @for (p of items; track p._id) {
        <div class="col-md-6 col-lg-4" data-aos="fade-up"><article class="card-x hoverable post-card overflow-hidden d-flex flex-column">
          <a [routerLink]="['/blog', p.slug]" [attr.aria-label]="p.title"><img [src]="p.featuredImage | img" [alt]="p.title" loading="lazy" width="640" height="360" /></a>
          <div class="p-4 d-flex flex-column flex-grow-1">
            <div class="small text-muted mb-2"><span class="chip">{{ p.category }}</span> {{ p.publishAt | date: 'mediumDate' }} · {{ p.readingTime }} min read</div>
            <h3 class="h5"><a [routerLink]="['/blog', p.slug]" class="text-reset">{{ p.title }}</a></h3>
            <p class="text-muted small flex-grow-1">{{ p.excerpt }}</p>
            <a [routerLink]="['/blog', p.slug]" class="fw-semibold small">Read article <i class="bi bi-arrow-right"></i></a>
          </div></article></div>
      } @empty { @if (loaded) { <p class="text-muted">No articles found.</p> } }
    </div>
    @if (embedded) { <div class="text-center mt-5"><a class="btn btn-ghost" routerLink="/blog">All Articles <i class="bi bi-arrow-right"></i></a></div> }
    @if (!embedded && pages > 1) {
      <nav class="d-flex justify-content-center gap-2 mt-5" aria-label="Pagination">
        @for (n of pageList; track n) { <button class="filter-btn" [class.active]="n === page" (click)="go(n)">{{ n }}</button> }
      </nav>
    }
  </div></section>`,
})
export class BlogPage implements OnInit {
  @Input() embedded = false; @Input() limit = 6;
  private api = inject(ApiService); private seo = inject(SeoService);
  items: Post[] = []; cats = BLOG_CATEGORIES; category = ''; search = ''; page = 1; pages = 1; loaded = false;
  q$ = new Subject<void>();
  get pageList() { return Array.from({ length: this.pages }, (_, i) => i + 1); }
  ngOnInit() {
    this.q$.pipe(debounceTime(300)).subscribe(() => { this.page = 1; this.load(); });
    this.load();
    if (!this.embedded) this.seo.set({ title: 'Blog', description: 'Articles and tutorials on web development, UI/UX design, freelancing and technology.' });
  }
  setCat(c: string) { this.category = c; this.page = 1; this.load(); }
  go(n: number) { this.page = n; this.load(); }
  load() {
    this.api.posts({ search: this.search, category: this.category, page: this.page, limit: this.embedded ? this.limit : 6 }).subscribe((r) => {
      this.items = r.items; this.pages = r.pages; this.loaded = true;
    });
  }
}
