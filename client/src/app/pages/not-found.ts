import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found', imports: [RouterLink],
  template: `<section class="section page-top text-center"><div class="container"><div class="display-1 grad-text fw-bold">404</div><h1 class="h3">Page not found</h1><p class="text-muted">The page you're looking for doesn't exist.</p><a routerLink="/" class="btn btn-accent">Back home</a></div></section>`,
})
export class NotFoundPage {}
