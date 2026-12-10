import { Pipe, PipeTransform } from '@angular/core';
import { API_ORIGIN } from './config';

/** Resolves uploaded files (/uploads/..) against the API origin; demo art (/demo/..) stays on the client. */
@Pipe({ name: 'img', standalone: true })
export class ImgPipe implements PipeTransform {
  transform(v?: string | null): string {
    if (!v) return '';
    return v.startsWith('/uploads/') ? API_ORIGIN + v : v;
  }
}
