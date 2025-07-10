import { Component, inject, OnInit } from '@angular/core';
import { ConcertsService } from '../concerts.service';
import { IConcert } from '../concert.model';

@Component({
  selector: 'app-concert-list',
  templateUrl: './concert-list.component.html',
  styleUrls: ['./concert-list.component.css'],
})
export class ConcertListComponent implements OnInit {
  readonly concertsService = inject(ConcertsService);
  concerts: IConcert[] = [];

  ngOnInit(): void {
    this.concertsService.getAllConcerts().subscribe({
      next: (concerts) => {
        
        this.concerts = concerts
      }
    })
  }
  
}
