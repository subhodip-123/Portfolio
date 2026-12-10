import { Component } from '@angular/core';
import { SectionHeadComponent } from '../shared/section-head.component';
import { InViewDirective } from '../shared/in-view.directive';

@Component({
  selector: 'app-process-section',
  imports: [SectionHeadComponent, InViewDirective],
  template: `
  <section class="section alt" id="process"><div class="container">
    <app-section-head eyebrow="Work Process" title="How we'll work together" sub="A clear, collaborative workflow with no surprises." [center]="true" />
    <div class="row g-4" (appInView)="seen = true" appInView>
      @for (s of steps; track s.title; let i = $index) {
        <div class="col-md-6 col-lg-4" data-aos="fade-up" [attr.data-aos-delay]="(i % 3) * 80"><div class="card-x p-4 position-relative">
          <span class="step-num">0{{ i + 1 }}</span><div class="icon-badge mb-3"><i class="bi" [class]="s.icon"></i></div>
          <h3 class="h5">{{ s.title }}</h3><p class="text-muted small">{{ s.text }}</p>
          <div class="bar" aria-hidden="true"><i [style.width.%]="seen ? ((i + 1) / steps.length) * 100 : 0"></i></div>
          <div class="small text-muted mt-1">Step {{ i + 1 }} of {{ steps.length }}</div>
        </div></div>
      }
    </div>
  </div></section>`,
})
export class ProcessSection {
  seen = false;
  steps = [
    { icon: 'bi-chat-dots', title: 'Understanding Requirements', text: 'We discuss goals, audience, scope and success metrics.' },
    { icon: 'bi-search', title: 'Research and Planning', text: 'Competitor review, sitemap and a delivery roadmap.' },
    { icon: 'bi-vector-pen', title: 'Wireframing and Design', text: 'Wireframes and high-fidelity designs you can review and refine.' },
    { icon: 'bi-code-slash', title: 'Development', text: 'Clean, maintainable code with regular progress demos.' },
    { icon: 'bi-speedometer2', title: 'Testing and Optimization', text: 'Cross-device testing, accessibility and performance tuning.' },
    { icon: 'bi-rocket-takeoff', title: 'Final Delivery', text: 'Launch, hand-over documentation and post-launch support.' },
  ];
}
