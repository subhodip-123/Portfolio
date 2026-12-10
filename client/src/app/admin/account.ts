import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminApi } from './admin-api.service';

@Component({
  selector: 'app-account-page',
  imports: [FormsModule],
  template: `
  <h1 class="h3 mb-4">Account</h1>
  <form class="card-x p-4" style="max-width:480px" (ngSubmit)="save()">
    <h2 class="h5">Change password</h2>
    <div class="mb-3"><label class="form-label" for="a-c">Current password</label><input id="a-c" type="password" class="form-control" name="c" [(ngModel)]="cur" autocomplete="current-password" required /></div>
    <div class="mb-3"><label class="form-label" for="a-n">New password (min. 10 characters)</label><input id="a-n" type="password" class="form-control" name="n" [(ngModel)]="next" autocomplete="new-password" required minlength="10" /></div>
    @if (msg) { <div class="alert-x mb-3" [class.ok]="ok" [class.err]="!ok">{{ msg }}</div> }
    <button class="btn btn-accent">Update password</button>
  </form>`,
})
export class AccountPage {
  private api = inject(AdminApi); cur = ''; next = ''; msg = ''; ok = false;
  save() {
    this.api.changePassword(this.cur, this.next).subscribe({
      next: () => { this.ok = true; this.msg = 'Password updated.'; this.cur = this.next = ''; },
      error: (e) => { this.ok = false; this.msg = e.error?.message || 'Failed'; },
    });
  }
}
