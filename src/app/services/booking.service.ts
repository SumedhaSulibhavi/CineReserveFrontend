import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  apiUrl = 'http://localhost:5005/api/Bookings';

  constructor(private http: HttpClient) { }

  createBooking(data:any){

    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.post(
      this.apiUrl,
      data,
      { headers }
    );
  }
}