import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-head',
  template: `
    <div [class.text-center]="center" [class.mx-auto]="center" class="mb-5" data-aos="fade-up">
      <span class="eyebrow">{{ eyebrow }}</span>
      @if (h1) { <h1 class="section-title">{{ title }}</h1> } @else { <h2 class="section-title">{{ title }}</h2> }
      @if (sub) { <p class="section-sub mt-3" [class.mx-auto]="center">{{ sub }}</p> }
    </div>`,
})
export class SectionHeadComponent {
  @Input() eyebrow = ''; @Input() title = ''; @Input() sub = ''; @Input() center = false; @Input() h1 = false;
}
