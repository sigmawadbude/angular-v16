import { Component, inject, OnInit } from '@angular/core';
import { ConcertsService } from '../concerts.service';
import { ActivatedRoute } from '@angular/router';
import { IConcert } from '../concert.model';

@Component({
  selector: 'app-concert-detail',
  templateUrl: './concert-detail.component.html',
  styleUrls: ['./concert-detail.component.css'],
})
export class ConcertDetailComponent implements OnInit {
  readonly concertsService = inject(ConcertsService);
  readonly route = inject(ActivatedRoute);
  concert_info: IConcert | null = null;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('concert_id');
    if(id && !isNaN(+id)) {
      this.concertsService.getConcertById(+id).subscribe({
        next: concert => this.concert_info = concert
      })
    }
  }
}
