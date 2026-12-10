import { Component, Input, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { Profile } from '../core/models';
import { ImgPipe } from '../core/img.pipe';
import { API } from '../core/config';
import { SeoService } from '../core/seo.service';
import { CountUpDirective } from '../shared/count-up.directive';
import { SectionHeadComponent } from '../shared/section-head.component';

@Component({
  selector: 'app-about-page',
  imports: [RouterLink, ImgPipe, CountUpDirective, SectionHeadComponent],
  template: `
  <section class="section alt" [class.page-top]="!embedded" id="about">
    <div class="container">
      @if (p) {
        <div class="row g-5 align-items-center">
          <div class="col-lg-5" data-aos="fade-right">
            <div class="hero-photo"><img [src]="p.photo | img" [alt]="p.name" loading="lazy" /></div>
          </div>
          <div class="col-lg-7" data-aos="fade-left">
            <span class="eyebrow">About Me</span>
            @if (embedded) { <h2 class="section-title">Designer-minded developer, developer-minded designer</h2> } @else { <h1 class="section-title">Designer-minded developer, developer-minded designer</h1> }
            @for (b of p.bio; track b) { <p class="text-muted mt-3">{{ b }}</p> }
            <div class="row g-3 my-4">
              @for (s of stats; track s.label) {
                <div class="col-6 col-md-3"><div class="card-x p-3 text-center"><div class="stat-num grad-text"><span [appCountUp]="s.value" [suffix]="'+'"></span></div><div class="small text-muted">{{ s.label }}</div></div></div>
              }
            </div>
            <a class="btn btn-accent me-2" [href]="api + '/resume'"><i class="bi bi-download"></i> Download CV</a>
            <a class="btn btn-ghost" routerLink="/hire-me">Hire Me</a>
          </div>
        </div>
        @if (!embedded) {
          <div class="row g-4 mt-5">
            <div class="col-md-6" data-aos="fade-up"><div class="card-x p-4"><h3 class="h5"><i class="bi bi-lightbulb text-primary me-2"></i>Work Philosophy</h3><p class="text-muted mb-0">{{ p.philosophy }}</p></div></div>
            <div class="col-md-6" data-aos="fade-up" data-aos-delay="100"><div class="card-x p-4"><h3 class="h5"><i class="bi bi-bullseye text-primary me-2"></i>Career Objectives</h3><p class="text-muted mb-0">{{ p.objectives }}</p></div></div>
            <div class="col-12" data-aos="fade-up"><div class="card-x p-4"><h3 class="h5"><i class="bi bi-heart text-primary me-2"></i>Interests</h3>@for (i of p.interests; track i) { <span class="chip">{{ i }}</span> }</div></div>
          </div>
          <div class="mt-5">
            <app-section-head eyebrow="Career Journey" title="How I got here" />
            <div class="timeline">
              @for (j of p.journey; track j.year) {
                <div class="item" data-aos="fade-up"><div class="card-x p-4"><span class="chip">{{ j.year }}</span><h3 class="h5">{{ j.title }}</h3><p class="text-muted mb-0">{{ j.text }}</p></div></div>
              }
            </div>
            <div class="d-flex gap-2 flex-wrap"><a class="btn btn-ghost" routerLink="/experience">Work Experience</a><a class="btn btn-ghost" routerLink="/education">Education</a><a class="btn btn-ghost" routerLink="/certifications">Certifications</a></div>
          </div>
        }
      }
    </div>
  </section>`,
})
export class AboutPage implements OnInit {
  @Input() embedded = false;
  private apiSvc = inject(ApiService); private seo = inject(SeoService);
  api = API; p?: Profile; stats: { label: string; value: number }[] = [];
  ngOnInit() {
    this.apiSvc.profile().subscribe((p) => {
      this.p = p;
      this.stats = [
        { label: 'Years of Experience', value: p.stats.yearsExperience }, { label: 'Projects Completed', value: p.stats.projectsCompleted },
        { label: 'Happy Clients', value: p.stats.happyClients }, { label: 'Technologies Used', value: p.stats.technologies },
      ];
      if (!this.embedded) this.seo.set({ title: 'About Me', description: p.intro, image: p.photo });
    });
  }
}
