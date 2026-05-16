import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',

  standalone:true,

  imports:[CommonModule, FormsModule],

  templateUrl: './login.component.html',

  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email:string='';

  password:string='';

  constructor(
    private authService:AuthService,
    private router:Router
  ){}

  login(){

    const payload = {

      email:this.email,

      password:this.password
    };

    this.authService
      .login(payload)
      .subscribe({

        next:(res:any)=>{

          localStorage.setItem(
            'token',
            res.token
          );

          alert('Login Successful');
this.router.navigate(['/movies']);
        },

        error:(err)=>{

          alert(err.error);
        }
      });
  }
}