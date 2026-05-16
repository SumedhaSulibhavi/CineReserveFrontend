// import { Component, OnInit } from '@angular/core';

// import { CommonModule } from '@angular/common';

// import { Router } from '@angular/router';

// import { MovieService } from '../../services/movie.service';

// import { RouterModule } from '@angular/router';

// @Component({
//   selector: 'app-movies',

//   standalone:true,

//   imports:[CommonModule,   RouterModule],

//   templateUrl: './movies.component.html',

//   styleUrls: ['./movies.component.css']
// })
// export class MoviesComponent implements OnInit {

//   movies:any[] = [];

//   constructor(
//     private movieService:MovieService,
//     private router:Router
//   ){}

//   ngOnInit(): void {

//     console.log('Movies Component Loaded');

//     this.loadMovies();
//   }

//   loadMovies(){

//     this.movieService
//       .getMovies()
//       .subscribe({

//         next:(res:any)=>{

//           console.log(res);

//           this.movies = res;
//         },

//         error:(err)=>{

//           console.log(err);
//         }
//       });
//   }

//   openMovie(movie:any){

//     this.router.navigate([
//       '/seats',
//       1
//     ]);
//   }
// }

import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { RouterModule } from '@angular/router';

import { MovieService } from '../../services/movie.service';

@Component({

  selector:'app-movies',

  standalone:true,

  imports:[
    CommonModule,
    RouterModule
  ],

  templateUrl:'./movies.component.html',

  styleUrls:['./movies.component.css']
})

export class MoviesComponent implements OnInit {

  movies:any[] = [];

  constructor(
    private movieService:MovieService
  ){}

  ngOnInit(): void {

    console.log("Movies Component Loaded");

    this.movieService
      .getMovies()
      .subscribe({

        next:(res:any)=>{

          console.log(res);

          this.movies = res;
        },

        error:(err)=>{

          console.log(err);
        }
      });
  }
}