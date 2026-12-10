import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [FormsModule, RouterLink],
  template: `
  <div class="min-vh-100 d-flex align-items-center justify-content-center p-3" style="background:var(--surface-2)">
    <form class="card-x p-4 p-md-5 w-100" style="max-width:420px" (ngSubmit)="go()">
      <a routerLink="/" class="small"><i class="bi bi-arrow-left"></i> Back to site</a>
      <h1 class="h3 mt-3">Admin Login</h1><p class="text-muted small">Sign in to manage your portfolio.</p>
      <div class="mb-3"><label class="form-label" for="l-e">Email</label><input id="l-e" type="email" class="form-control" name="email" [(ngModel)]="email" autocomplete="username" required /></div>
      <div class="mb-3"><label class="form-label" for="l-p">Password</label><input id="l-p" type="password" class="form-control" name="password" [(ngModel)]="password" autocomplete="current-password" required /></div>
      @if (error) { <div class="alert-x err mb-3" role="alert">{{ error }}</div> }
      <button class="btn btn-accent w-100" [disabled]="busy">{{ busy ? 'Signing in…' : 'Sign in' }}</button>
    </form>
  </div>`,
})
export class LoginPage {
  private auth = inject(AuthService); private router = inject(Router);
  email = ''; password = ''; error = ''; busy = false;
  go() {
    this.busy = true; this.error = '';
    this.auth.login(this.email, this.password).subscribe({
      next: () => this.router.navigate(['/admin']),
      error: (e) => { this.busy = false; this.error = e.error?.message || 'Login failed'; },
    });
  }
}
