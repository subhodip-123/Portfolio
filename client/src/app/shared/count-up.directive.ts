import { Directive, ElementRef, Input, OnDestroy, AfterViewInit } from '@angular/core';

/** Animates a number from 0 to `appCountUp` when scrolled into view. */
@Directive({ selector: '[appCountUp]', standalone: true })
export class CountUpDirective implements AfterViewInit, OnDestroy {
  @Input('appCountUp') target = 0;
  @Input() suffix = '';
  private io?: IntersectionObserver;
  constructor(private el: ElementRef<HTMLElement>) {}
  ngAfterViewInit() {
    const node = this.el.nativeElement;
    node.textContent = '0' + this.suffix;
    this.io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      this.io?.disconnect();
      const start = performance.now(), dur = 1600, to = +this.target || 0;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        node.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + this.suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    this.io.observe(node);
  }
  ngOnDestroy() { this.io?.disconnect(); }
}
