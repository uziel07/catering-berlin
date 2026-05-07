import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'page-track',
  imports: [CommonModule],
  templateUrl: './track.html',
  styleUrl: './track.css',
})
export class TrackPage {
  readonly orderId = signal('');
  readonly searched = signal(false);

  trackOrder() {
    this.searched.set(true);
  }
}
