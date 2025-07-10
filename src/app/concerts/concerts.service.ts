import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IConcert } from './concert.model';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ConcertsService {
  readonly url = '/api/concerts/';
  readonly http = inject(HttpClient);

  getAllConcerts() {
    return this.http.get<IConcert[]>(this.url).pipe(
      map((concerts) =>
        concerts.map((concert) => ({
          ...concert,
          concert_image: this.getImageUrl(concert.concert_image),
        }))
      )
    );
  }

  getConcertById(concert_id: number) {
    return this.http.get<IConcert>(this.url + concert_id).pipe(
      map((concert) => ({
          ...concert,
          concert_image: this.getImageUrl(concert.concert_image),
        })
      )
    );
  }

  getImageUrl(concert_image: string) {
    return 'assets' + concert_image;
  }
}
