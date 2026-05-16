import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { ActivatedRoute } from '@angular/router';

import { BookingService } from '../../services/booking.service';

import { MovieService } from '../../services/movie.service';

import { Router } from '@angular/router';

@Component({
  selector: 'app-seat-layout',

  standalone:true,

  imports:[CommonModule],

  templateUrl: './seat-layout.component.html',

  styleUrls: ['./seat-layout.component.css']
})
export class SeatLayoutComponent implements OnInit {

  rows:string[] = ['A','B','C','D','E','F','G','H'];

  seatNumbers:number[] = [1,2,3,4,5,6,7,8,9,10];

  selectedSeats:any[] = [];

  bookedSeats:any[] = [];

  totalPrice:number = 0;

  showtimeId:number = 1;

 constructor(
  private route: ActivatedRoute,
  private bookingService: BookingService,
  private movieService: MovieService,
  private router:Router
){}

  ngOnInit(): void {

    this.showtimeId = Number(
      this.route.snapshot.paramMap.get('id')
    );
const showType = this.showtimeId % 10;

if(showType == 1){
  this.showName = '🌅 Morning Show';
}
else if(showType == 2){
  this.showName = '☀ Afternoon Show';
}
else if(showType == 3){
  this.showName = '🌇 Evening Show';
}
else{
  this.showName = '🌙 Night Show';
}

    this.loadBookedSeats();
  }

  loadBookedSeats(){

    this.movieService
      .getBookedSeats(this.showtimeId)
      .subscribe((res:any)=>{

       this.bookedSeats = res.$values || res;
      });
  }

 isBooked(row:string, seat:number){

  return this.bookedSeats.some(
    (x:any)=>
      x.rowNumber === row &&
      Number(x.seatNumber) === seat
  );
}

  isSelected(row:string, seat:number){

    return this.selectedSeats.some(
      x =>
        x.rowNumber === row &&
        x.seatNumber === seat
    );
  }

  toggleSeat(row:string, seat:number){

    if(this.isBooked(row, seat)){
      return;
    }

    const index = this.selectedSeats.findIndex(
      x =>
        x.rowNumber === row &&
Number(x.seatNumber) === seat
    );

    if(index > -1){

      this.selectedSeats.splice(index,1);

    }else{

      this.selectedSeats.push({
        rowNumber: row,
        seatNumber: seat
      });
    }

    this.calculateTotal();
  }

  calculateTotal(){

    let total = 0;

    for(let seat of this.selectedSeats){

      let price = 200;

      if(
        seat.rowNumber === 'G' ||
        seat.rowNumber === 'H'
      ){
        price += 100;
      }

      total += price;
    }

    this.totalPrice = total;
  }

 bookTickets(){

  const payload = {

    showtimeId: this.showtimeId,

    seats: this.selectedSeats.map(seat => ({

      rowNumber: seat.rowNumber,

      seatNumber: seat.seatNumber

    }))
  };

  console.log(payload);

  this.bookingService
    .createBooking(payload)
    .subscribe({

      next:(res:any)=>{

        this.router.navigate(['/booking-success']);

      },

      error:(err)=>{

        console.log(err);

        alert("Booking Failed");
      }
    });
}

showName:string = '';
}