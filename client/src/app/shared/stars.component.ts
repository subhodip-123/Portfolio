import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stars',
  template: `<span class="stars" role="img" [attr.aria-label]="rating + ' out of 5 stars'">@for (s of [1,2,3,4,5]; track s) {<i class="bi" [class.bi-star-fill]="s <= rating" [class.bi-star]="s > rating"></i>}</span>`,
})
export class StarsComponent { @Input() rating = 5; }
