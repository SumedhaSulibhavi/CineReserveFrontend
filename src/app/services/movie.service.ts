import { HttpClient } from '@angular/common/http';

import { Injectable } from '@angular/core';

import { environment } from '../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  constructor(
    private http:HttpClient
  ) { }

  getMovies(){

    return this.http.get(
      `${environment.apiUrl}/movies`
    );
  }

  getShowtimes(movieId:number){

    return this.http.get(
      `${environment.apiUrl}/showtimes/${movieId}`
    );
  }

  getBookedSeats(showtimeId:number){

    return this.http.get(
      `${environment.apiUrl}/showtimes/seats/${showtimeId}`
    );
  }
}