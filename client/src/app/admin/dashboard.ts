import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminApi } from './admin-api.service';

@Component({
  selector: 'app-dashboard-page',
  imports: [RouterLink],
  template: `
  <h1 class="h3 mb-4">Dashboard</h1>
  @if (s) {
    <div class="row g-3">
      @for (c of cards; track c.label) {
        <div class="col-6 col-lg-3"><a [routerLink]="c.link" class="card-x hoverable p-3 d-block text-reset">
          <div class="d-flex align-items-center gap-3"><div class="icon-badge" style="width:46px;height:46px;font-size:1.2rem"><i class="bi" [class]="c.icon"></i></div>
            <div><div class="stat-num" style="font-size:1.8rem">{{ s[c.key] }}</div><div class="small text-muted">{{ c.label }}</div></div></div></a></div>
      }
    </div>
    <p class="small text-muted mt-3">Monthly visitors = unique (hashed) visitors per day, summed for the current month. Connect Google Analytics via Profile → GA ID for detailed reports.</p>
  }`,
})
export class DashboardPage implements OnInit {
  private api = inject(AdminApi); s: any;
  cards = [
    { key: 'projects', label: 'Total projects', icon: 'bi-kanban', link: '../r/projects' }, { key: 'publishedProjects', label: 'Published projects', icon: 'bi-eye', link: '../r/projects' },
    { key: 'services', label: 'Total services', icon: 'bi-briefcase', link: '../r/services' }, { key: 'enquiries', label: 'Total enquiries', icon: 'bi-inbox', link: '../enquiries' },
    { key: 'newEnquiries', label: 'New enquiries', icon: 'bi-bell', link: '../enquiries' }, { key: 'testimonials', label: 'Testimonials', icon: 'bi-chat-quote', link: '../r/testimonials' },
    { key: 'pendingTestimonials', label: 'Reviews awaiting approval', icon: 'bi-hourglass-split', link: '../r/testimonials' }, { key: 'posts', label: 'Blog posts', icon: 'bi-journal-text', link: '../r/posts' },
    { key: 'monthlyVisitors', label: 'Monthly visitors', icon: 'bi-people', link: '.' },
  ];
  ngOnInit() { this.api.stats().subscribe((s) => (this.s = s)); }
}
