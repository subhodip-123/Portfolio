import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { API } from './config';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  user: { name: string; email: string; role: string } | null = JSON.parse(sessionStorage.getItem('user') || 'null');
  get token() { return sessionStorage.getItem('token'); }
  get loggedIn() { return !!this.token; }
  login(email: string, password: string) {
    return this.http.post<any>(`${API}/auth/login`, { email, password }).pipe(
      tap((r) => { sessionStorage.setItem('token', r.token); sessionStorage.setItem('user', JSON.stringify(r.user)); this.user = r.user; })
    );
  }
  logout() { sessionStorage.removeItem('token'); sessionStorage.removeItem('user'); this.user = null; }
}
