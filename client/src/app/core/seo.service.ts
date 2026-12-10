import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);
  private doc = inject(DOCUMENT);
  siteName = 'Portfolio';

  set(opts: { title: string; description?: string; image?: string; type?: string; jsonLd?: object }) {
    const full = opts.title.includes(this.siteName) ? opts.title : `${opts.title} | ${this.siteName}`;
    this.title.setTitle(full);
    const url = this.doc.location.href;
    const set = (attr: 'name' | 'property', key: string, content?: string) =>
      content ? this.meta.updateTag({ [attr]: key, content }) : this.meta.removeTag(`${attr}='${key}'`);
    set('name', 'description', opts.description);
    set('property', 'og:title', full);
    set('property', 'og:description', opts.description);
    set('property', 'og:type', opts.type || 'website');
    set('property', 'og:url', url);
    set('property', 'og:image', opts.image && (opts.image.startsWith('http') ? opts.image : this.doc.location.origin + opts.image));
    set('name', 'twitter:card', 'summary_large_image');
    let link = this.doc.querySelector<HTMLLinkElement>('link[rel=canonical]');
    if (!link) { link = this.doc.createElement('link'); link.rel = 'canonical'; this.doc.head.appendChild(link); }
    link.href = url.split('?')[0];
    this.setJsonLd(opts.jsonLd);
  }

  private setJsonLd(data?: object) {
    let el = this.doc.getElementById('jsonld') as HTMLScriptElement | null;
    if (!data) { el?.remove(); return; }
    if (!el) { el = this.doc.createElement('script'); el.id = 'jsonld'; el.type = 'application/ld+json'; this.doc.head.appendChild(el); }
    el.textContent = JSON.stringify(data);
  }
}
