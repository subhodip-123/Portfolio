import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';
import { API } from './config';
import * as T from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private cache = new Map<string, Observable<any>>();

  private cached<R>(path: string): Observable<R> {
    if (!this.cache.has(path)) this.cache.set(path, this.http.get<R>(`${API}${path}`).pipe(shareReplay(1)));
    return this.cache.get(path)!;
  }
  clearCache() { this.cache.clear(); }

  profile() { return this.cached<T.Profile>('/profile'); }
  projects() { return this.cached<T.Project[]>('/projects'); }
  project(slug: string) { return this.http.get<{ project: T.Project; related: T.Project[] }>(`${API}/projects/${slug}`); }
  services() { return this.cached<T.Service[]>('/services'); }
  service(slug: string) { return this.http.get<T.Service>(`${API}/services/${slug}`); }
  skills() { return this.cached<T.Skill[]>('/skills'); }
  experience() { return this.cached<T.Experience[]>('/experience'); }
  education() { return this.cached<T.Education[]>('/education'); }
  certifications() { return this.cached<T.Certification[]>('/certifications'); }
  testimonials() { return this.cached<T.Testimonial[]>('/testimonials'); }
  packages() { return this.cached<T.Pkg[]>('/packages'); }
  posts(p: { search?: string; category?: string; page?: number; limit?: number; tag?: string }) {
    let params = new HttpParams();
    Object.entries(p).forEach(([k, v]) => v !== undefined && v !== '' && v !== null && (params = params.set(k, String(v))));
    return this.http.get<{ items: T.Post[]; total: number; page: number; pages: number }>(`${API}/posts`, { params });
  }
  post(slug: string) { return this.http.get<{ post: T.Post; related: T.Post[] }>(`${API}/posts/${slug}`); }
  comment(slug: string, body: any) { return this.http.post<{ message: string }>(`${API}/posts/${slug}/comments`, body); }
  submitTestimonial(body: any) { return this.http.post<{ message: string }>(`${API}/testimonials`, body); }
  submitEnquiry(body: any) { return this.http.post<{ message: string }>(`${API}/enquiries`, body); }
  uploadAttachment(file: File) {
    const fd = new FormData(); fd.append('file', file);
    return this.http.post<{ url: string }>(`${API}/enquiries/upload`, fd);
  }
  track(path: string) { this.http.post(`${API}/track`, { path }).subscribe({ error: () => {} }); }
}
