import { Injectable, NgZone } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SseService {

  constructor(private zone: NgZone) {}

  connectSSE(url: string): Observable<number> {
    return new Observable<number>(observer => {
      const eventSource = new EventSource(url);

      eventSource.addEventListener('progress', (event: MessageEvent) => {
        this.zone.run(() => {
          const progress = parseInt(event.data, 10);
          observer.next(progress);
        });
      });

      eventSource.addEventListener('done', (event: MessageEvent) => {
        this.zone.run(() => {
          observer.complete();
        });
        eventSource.close();
      });
      

      eventSource.onerror = (error) => {
        this.zone.run(() => {
          observer.error(error);
        });
      };

      return () => {
        eventSource.close();
      };
    });
  }
}
