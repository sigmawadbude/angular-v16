import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { ConcertListComponent } from './concerts/concert-list/concert-list.component';
import { ConcertDetailComponent } from './concerts/concert-detail/concert-detail.component';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    AppComponent,
    ConcertListComponent,
    ConcertDetailComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    RouterModule.forRoot([
      { path: 'concerts', component: ConcertListComponent},      
      { path: 'concerts/:concert_id', component: ConcertDetailComponent},
      { path: '', redirectTo: 'concerts', pathMatch: "full" },
    ])
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
