import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthSecurity } from '../../service/securityServices/auth-security';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [RouterModule, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {

  constructor(private authSecurity: AuthSecurity) {
  }

  ngOnInit(): void {
  }

  checkLogin(): boolean {
    if (this.authSecurity.isAuthenticated()) {
      return true;
    } else {
      return false;
    }
  }
}
