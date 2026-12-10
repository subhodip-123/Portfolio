import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { ImgPipe } from '../core/img.pipe';

@Component({
  selector: 'app-lightbox',
  imports: [ImgPipe],
  template: `
    <div class="lightbox" role="dialog" aria-modal="true" aria-label="Image preview" (click)="closed.emit()">
      <button class="close-b" style="top:20px;right:20px" aria-label="Close" (click)="closed.emit()"><i class="bi bi-x-lg"></i></button>
      @if (images.length > 1) {
        <button class="nav-b" style="left:20px" aria-label="Previous" (click)="step(-1, $event)"><i class="bi bi-chevron-left"></i></button>
        <button class="nav-b" style="right:20px" aria-label="Next" (click)="step(1, $event)"><i class="bi bi-chevron-right"></i></button>
      }
      <img [src]="images[index] | img" alt="Project screenshot {{ index + 1 }}" (click)="$event.stopPropagation()" />
      <div class="position-absolute bottom-0 mb-3 text-white-50 small">{{ index + 1 }} / {{ images.length }}</div>
    </div>`,
})
export class LightboxComponent {
  @Input() images: string[] = [];
  @Input() index = 0;
  @Output() closed = new EventEmitter<void>();
  @Output() indexChange = new EventEmitter<number>();
  step(d: number, e?: Event) { e?.stopPropagation(); this.index = (this.index + d + this.images.length) % this.images.length; this.indexChange.emit(this.index); }
  @HostListener('document:keydown', ['$event']) key(e: KeyboardEvent) {
    if (e.key === 'Escape') this.closed.emit();
    if (e.key === 'ArrowRight') this.step(1);
    if (e.key === 'ArrowLeft') this.step(-1);
  }
}
