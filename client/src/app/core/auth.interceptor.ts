import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { API } from './config';
import { AuthService } from './auth.service';

/** Adds the JWT to admin calls and signs out on 401. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const isAdmin = req.url.startsWith(`${API}/admin`) || req.url.startsWith(`${API}/auth/me`);
  if (isAdmin && auth.token) req = req.clone({ setHeaders: { Authorization: `Bearer ${auth.token}` } });
  return next(req).pipe(catchError((e) => {
    if (e.status === 401 && isAdmin) { auth.logout(); router.navigate(['/admin/login']); }
    return throwError(() => e);
  }));
};
