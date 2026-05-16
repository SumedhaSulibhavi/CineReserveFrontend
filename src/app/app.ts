// import { NgModule } from '@angular/core';

// import { BrowserModule } from '@angular/platform-browser';

// import { RouterModule } from '@angular/router';

// import { App } from './app';

// import { routes } from './app.routes';

// import { NavbarComponent } from './components/navbar/navbar.component';

// @NgModule({

//   declarations:[

//   ],

//   imports:[

//     BrowserModule,

//     RouterModule.forRoot(routes),

//     App,

//     NavbarComponent

//   ],

//   providers:[],

//   bootstrap:[App]

// })
// export class AppModule{
// }

import { Component } from '@angular/core';

import { RouterOutlet } from '@angular/router';

import { NavbarComponent } from './components/navbar/navbar.Component';

@Component({
  selector: 'app-root',

  standalone:true,

  imports:[
    RouterOutlet,
    NavbarComponent
  ],

  templateUrl:'./app.html',

  styleUrl:'./app.css'
})
export class App{
}