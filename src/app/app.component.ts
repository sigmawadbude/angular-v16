import { Component, inject, OnInit, signal } from '@angular/core';
import { SseService } from './sse.service';

@Component({
  selector: 'app-root',
  template: `<div style="max-width: 400px; margin: 2rem auto; text-align: center;">
      <h3>Progress: {{ progress() }}%</h3>
      <progress [value]="progress()" max="100"></progress>
      <div *ngIf="done()">✅ Done!</div>
      <button (click)="startProgress()" [disabled]="active()">Start</button>
    </div>`,
})
export class AppComponent {
  progress = signal(0);
  active = signal(false);
  done = signal(false);

  constructor(private sse: SseService) {}

  startProgress() {
    this.progress.set(0);
    this.done.set(false);
    this.active.set(true);

    this.sse.connectSSE('/api/sse').subscribe({
      next: val => this.progress.set(val),
      complete: () => {
        this.done.set(true);
        this.active.set(false);
      },
      error: err => {
        console.error('SSE Error:', err);
        this.active.set(false);
      }
    });
  }
}
