import { AfterViewInit, Component, ElementRef, Input, OnChanges, OnDestroy, ViewChild } from '@angular/core';
import Swiper from 'swiper';
import { Autoplay, Pagination } from 'swiper/modules';
import { Testimonial } from '../core/models';
import { ImgPipe } from '../core/img.pipe';
import { StarsComponent } from './stars.component';

@Component({
  selector: 'app-testimonial-carousel',
  imports: [ImgPipe, StarsComponent],
  template: `
    <div class="swiper" #host aria-roledescription="carousel" aria-label="Client testimonials">
      <div class="swiper-wrapper">
        @for (t of items; track t._id) {
          <div class="swiper-slide">
            <figure class="card-x p-4 m-0 d-flex flex-column">
              <app-stars [rating]="t.rating" class="mb-3" />
              <blockquote class="flex-grow-1 mb-4">“{{ t.review }}”</blockquote>
              <figcaption class="d-flex align-items-center gap-3">
                <img class="avatar" [src]="t.image | img" [alt]="t.clientName" width="54" height="54" loading="lazy" />
                <div><strong>{{ t.clientName }}</strong><div class="small text-muted">{{ t.designation }}, {{ t.company }}</div>
                  @if (t.projectName) { <div class="small text-muted">Project: {{ t.projectName }}</div> }</div>
              </figcaption>
            </figure>
          </div>
        }
      </div>
      <div class="swiper-pagination"></div>
    </div>`,
})
export class TestimonialCarouselComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() items: Testimonial[] = [];
  @ViewChild('host') host!: ElementRef<HTMLElement>;
  private swiper?: Swiper;
  ngAfterViewInit() { this.init(); }
  ngOnChanges() { if (this.host) setTimeout(() => this.init()); }
  private init() {
    this.swiper?.destroy(true, true);
    if (!this.items.length) return;
    this.swiper = new Swiper(this.host.nativeElement, {
      modules: [Autoplay, Pagination], spaceBetween: 24, slidesPerView: 1, autoplay: { delay: 6000, disableOnInteraction: false },
      pagination: { el: this.host.nativeElement.querySelector('.swiper-pagination') as HTMLElement, clickable: true },
      breakpoints: { 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } },
    });
  }
  ngOnDestroy() { this.swiper?.destroy(true, true); }
}
