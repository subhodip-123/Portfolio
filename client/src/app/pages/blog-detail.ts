import { Component, Input, OnChanges, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Post } from '../core/models';
import { ImgPipe } from '../core/img.pipe';
import { SeoService } from '../core/seo.service';

@Component({
  selector: 'app-blog-detail-page',
  imports: [RouterLink, DatePipe, FormsModule, ImgPipe],
  template: `
  <article class="section page-top"><div class="container" style="max-width:860px">
    @if (p) {
      <a routerLink="/blog" class="small"><i class="bi bi-arrow-left"></i> All articles</a>
      <div class="mt-3"><span class="chip">{{ p.category }}</span></div>
      <h1 class="section-title mt-2">{{ p.title }}</h1>
      <div class="text-muted small my-3"><i class="bi bi-person"></i> {{ p.authorName }} · {{ p.publishAt | date: 'longDate' }} · {{ p.readingTime }} min read</div>
      <img class="w-100 rounded-4 mb-4" [src]="p.featuredImage | img" [alt]="p.title" />
      <div class="prose" [innerHTML]="p.content"></div>
      <div class="my-4">@for (t of p.tags; track t) { <span class="chip outline">#{{ t }}</span> }</div>
      <div class="d-flex align-items-center gap-2 mb-5"><strong class="small">Share:</strong>
        <a class="icon-btn" [href]="'https://twitter.com/intent/tweet?url=' + url + '&text=' + enc(p.title)" target="_blank" rel="noopener" aria-label="Share on X"><i class="bi bi-twitter-x"></i></a>
        <a class="icon-btn" [href]="'https://www.linkedin.com/sharing/share-offsite/?url=' + url" target="_blank" rel="noopener" aria-label="Share on LinkedIn"><i class="bi bi-linkedin"></i></a>
        <a class="icon-btn" [href]="'https://www.facebook.com/sharer/sharer.php?u=' + url" target="_blank" rel="noopener" aria-label="Share on Facebook"><i class="bi bi-facebook"></i></a>
        <button class="icon-btn" (click)="copy()" aria-label="Copy link"><i class="bi" [class.bi-link-45deg]="!copied" [class.bi-check2]="copied"></i></button></div>
      <div class="card-x p-4 mb-5"><strong>{{ p.authorName }}</strong><p class="text-muted mb-0 small">{{ p.authorBio }}</p></div>

      <h2 class="h4">Comments ({{ p.comments?.length || 0 }})</h2>
      @for (c of p.comments; track $index) { <div class="card-x p-3 mb-2"><strong>{{ c.name }}</strong> <span class="small text-muted">{{ c.createdAt | date: 'mediumDate' }}</span><p class="mb-0 text-muted">{{ c.message }}</p></div> }
      <form class="card-x p-4 mt-3" (ngSubmit)="comment()" #f="ngForm">
        <div class="mb-3"><label class="form-label" for="c-n">Name</label><input id="c-n" class="form-control" name="name" [(ngModel)]="cName" required /></div>
        <div class="mb-3"><label class="form-label" for="c-m">Comment</label><textarea id="c-m" rows="3" class="form-control" name="message" [(ngModel)]="cMsg" required></textarea></div>
        <input class="hp" tabindex="-1" name="website" [(ngModel)]="hp" autocomplete="off" aria-hidden="true" />
        @if (cNote) { <div class="alert-x ok mb-3">{{ cNote }}</div> }
        <button class="btn btn-accent btn-sm" [disabled]="f.invalid">Post Comment</button>
      </form>

      @if (related.length) {
        <h2 class="h4 mt-5 mb-3">Related articles</h2>
        <div class="row g-3">@for (r of related; track r._id) { <div class="col-md-4"><a [routerLink]="['/blog', r.slug]" class="card-x hoverable d-block overflow-hidden text-reset"><img class="w-100" [src]="r.featuredImage | img" [alt]="r.title" loading="lazy" /><div class="p-3 fw-semibold small">{{ r.title }}</div></a></div> }</div>
      }
    } @else if (notFound) { <h1>Article not found</h1><a routerLink="/blog">Back to blog</a> }
  </div></article>`,
})
export class BlogDetailPage implements OnChanges {
  @Input() slug = '';
  private api = inject(ApiService); private seo = inject(SeoService);
  p?: Post; related: Post[] = []; notFound = false; copied = false;
  cName = ''; cMsg = ''; hp = ''; cNote = ''; private ts = Date.now();
  get url() { return encodeURIComponent(location.href); }
  enc(s: string) { return encodeURIComponent(s); }
  ngOnChanges() {
    this.notFound = false; this.p = undefined;
    this.api.post(this.slug).subscribe({
      next: (r) => {
        this.p = r.post; this.related = r.related;
        this.seo.set({
          title: r.post.seoTitle || r.post.title, description: r.post.seoDescription || r.post.excerpt, image: r.post.featuredImage, type: 'article',
          jsonLd: { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: r.post.title, datePublished: r.post.publishAt, author: { '@type': 'Person', name: r.post.authorName } },
        });
      },
      error: () => (this.notFound = true),
    });
  }
  copy() { navigator.clipboard?.writeText(location.href); this.copied = true; setTimeout(() => (this.copied = false), 2000); }
  comment() {
    this.api.comment(this.slug, { name: this.cName, message: this.cMsg, website: this.hp, ts: this.ts }).subscribe({
      next: (r) => { this.cNote = r.message; this.cName = this.cMsg = ''; }, error: (e) => (this.cNote = e.error?.message || 'Could not post comment.'),
    });
  }
}
