import { Directive, ElementRef, EventEmitter, OnDestroy, AfterViewInit, Output } from '@angular/core';

/** Emits once when the element enters the viewport. */
@Directive({ selector: '[appInView]', standalone: true })
export class InViewDirective implements AfterViewInit, OnDestroy {
  @Output() appInView = new EventEmitter<void>();
  private io?: IntersectionObserver;
  constructor(private el: ElementRef<HTMLElement>) {}
  ngAfterViewInit() {
    this.io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { this.appInView.emit(); this.io?.disconnect(); } }, { threshold: 0.3 });
    this.io.observe(this.el.nativeElement);
  }
  ngOnDestroy() { this.io?.disconnect(); }
}
