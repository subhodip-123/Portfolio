import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API } from '../core/config';
import { ApiService } from '../core/api.service';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AdminApi {
  private http = inject(HttpClient);
  private pub = inject(ApiService);
  private base = `${API}/admin`;
  list<T = any>(res: string) { return this.http.get<T[]>(`${this.base}/${res}`); }
  create(res: string, body: any) { return this.http.post<any>(`${this.base}/${res}`, body).pipe(tap(() => this.pub.clearCache())); }
  update(res: string, id: string, body: any) { return this.http.put<any>(`${this.base}/${res}/${id}`, body).pipe(tap(() => this.pub.clearCache())); }
  remove(res: string, id: string) { return this.http.delete(`${this.base}/${res}/${id}`).pipe(tap(() => this.pub.clearCache())); }
  profile() { return this.http.get<any>(`${this.base}/profile`); }
  saveProfile(b: any) { return this.http.put<any>(`${this.base}/profile`, b).pipe(tap(() => this.pub.clearCache())); }
  stats() { return this.http.get<any>(`${this.base}/stats`); }
  upload(file: File) { const fd = new FormData(); fd.append('file', file); return this.http.post<{ url: string }>(`${this.base}/upload`, fd); }
  enquiries(status = '') { return this.http.get<any[]>(`${this.base}/enquiries`, { params: status ? { status } : {} }); }
  setEnquiryStatus(id: string, status: string) { return this.http.put<any>(`${this.base}/enquiries/${id}`, { status }); }
  addNote(id: string, text: string) { return this.http.post<any>(`${this.base}/enquiries/${id}/notes`, { text }); }
  reply(id: string, subject: string, body: string) { return this.http.post<any>(`${this.base}/enquiries/${id}/reply`, { subject, body }); }
  deleteEnquiry(id: string) { return this.http.delete(`${this.base}/enquiries/${id}`); }
  exportCsv() { return this.http.get(`${this.base}/enquiries/export.csv`, { responseType: 'blob' }); }
  moderateComment(postId: string, cid: string, approved: boolean) { return this.http.put<any>(`${this.base}/posts/${postId}/comments/${cid}`, { approved }); }
  changePassword(currentPassword: string, newPassword: string) { return this.http.post(`${this.base}/change-password`, { currentPassword, newPassword }); }
}
