import { Routes } from '@angular/router';


import { LoginComponent } from './components/login/login.component';

import { MoviesComponent } from './components/movies/movies.component';

import { SeatLayoutComponent } from './components/seat-layout/seat-layout.component';

import { BookingSuccessComponent } from './components/booking-success/booking-success.component';

export const routes: Routes = [

  {
    path:'',
    redirectTo:'login',
    pathMatch:'full'
  },

  {
    path:'login',
    component:LoginComponent
  },

  {
    path:'movies',
    component:MoviesComponent
  },

  {
    path:'seats/:id',
    component:SeatLayoutComponent
  },

  {
  path:'booking-success',
  component:BookingSuccessComponent
}
];