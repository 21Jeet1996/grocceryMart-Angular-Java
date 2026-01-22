import { Component, OnInit } from '@angular/core';
import { AuthSecurity } from '../service/securityServices/auth-security';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit{

  constructor( private authSecurity: AuthSecurity, private router:Router){}

  ngOnInit(): void {
    if(!this.authSecurity.accessToken){
      this.router.navigate(['/login']);
    }
  }

}
