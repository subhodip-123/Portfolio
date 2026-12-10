import { Component, Input, OnInit, inject } from '@angular/core';
import { ApiService } from '../core/api.service';
import { Skill } from '../core/models';
import { SeoService } from '../core/seo.service';
import { SectionHeadComponent } from '../shared/section-head.component';
import { InViewDirective } from '../shared/in-view.directive';

@Component({
  selector: 'app-skills-page',
  imports: [SectionHeadComponent, InViewDirective],
  template: `
  <section class="section" [class.page-top]="!embedded" id="skills">
    <div class="container">
      <app-section-head eyebrow="Skills & Technologies" title="Tools I use to bring ideas to life" sub="Proficiency bars are self-assessed and configured by me – they reflect comfort level, not a certified measurement." [h1]="!embedded" />
      <div class="d-flex flex-wrap gap-2 justify-content-between mb-4">
        <div>@for (g of groups; track g) { <button class="filter-btn" [class.active]="group === g" (click)="group = g">{{ g }}</button> }</div>
        <div>@for (v of views; track v.key) { <button class="filter-btn" [class.active]="view === v.key" (click)="view = v.key"><i class="bi" [class]="v.icon"></i> {{ v.label }}</button> }</div>
      </div>
      <div appInView (appInView)="seen = true">
        @if (view === 'bars') {
          <div class="row g-4">
            @for (s of shown; track s._id) {
              <div class="col-md-6" data-aos="fade-up">
                <div class="card-x p-3 px-4">
                  <div class="d-flex justify-content-between mb-2"><strong><i class="bi me-2 text-primary" [class]="s.icon || 'bi-code'"></i>{{ s.name }}</strong>
                    <span class="small text-muted">{{ s.showLevel ? s.level + '% · ' : '' }}{{ s.years }} yrs</span></div>
                  @if (s.showLevel) { <div class="bar" role="progressbar" [attr.aria-valuenow]="s.level" aria-valuemin="0" aria-valuemax="100" [attr.aria-label]="s.name + ' proficiency'"><i [style.width.%]="seen ? s.level : 0"></i></div> }
                </div>
              </div>
            }
          </div>
        }
        @if (view === 'rings') {
          <div class="row g-4">
            @for (s of shown; track s._id) {
              <div class="col-6 col-md-4 col-lg-3" data-aos="zoom-in"><div class="card-x p-4 text-center">
                <div class="ring-chart mx-auto mb-3" [style.--p]="seen && s.showLevel ? s.level : 0"><b>{{ s.showLevel ? s.level + '%' : s.years + 'y' }}</b></div>
                <strong>{{ s.name }}</strong><div class="small text-muted">{{ s.years }} years</div></div></div>
            }
          </div>
        }
        @if (view === 'grid') {
          <div class="row g-3">
            @for (s of shown; track s._id) {
              <div class="col-6 col-md-3 col-lg-2" data-aos="fade-up"><div class="tech-tile"><i class="bi" [class]="s.icon || 'bi-code'"></i><strong class="small">{{ s.name }}</strong><div class="small text-muted">{{ s.years }} yrs</div></div></div>
            }
          </div>
        }
      </div>
    </div>
  </section>`,
})
export class SkillsPage implements OnInit {
  @Input() embedded = false;
  private api = inject(ApiService); private seo = inject(SeoService);
  skills: Skill[] = []; groups = ['All', 'Developer', 'Designer']; group = 'All'; view = 'bars'; seen = false;
  views = [{ key: 'bars', label: 'Bars', icon: 'bi-bar-chart-steps' }, { key: 'rings', label: 'Circles', icon: 'bi-pie-chart' }, { key: 'grid', label: 'Icons', icon: 'bi-grid' }];
  get shown() { return this.group === 'All' ? this.skills : this.skills.filter((s) => s.group === this.group); }
  ngOnInit() {
    this.api.skills().subscribe((s) => (this.skills = s));
    if (!this.embedded) this.seo.set({ title: 'Skills & Technologies', description: 'Developer and designer skills: Angular, TypeScript, Node.js, MongoDB, Figma and more.' });
  }
}
