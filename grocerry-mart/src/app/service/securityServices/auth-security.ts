import { computed, Injectable, signal } from '@angular/core';
import { AuthResponse } from '../../interface/auth-response';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root',
})
export class AuthSecurity {

  // private helper = new JwtHelperService();
  accessToken = signal<string | null>(null);
  roles = signal<string[]>([]);
  expiryTime = signal<Date | null>(null);
  isAuthenticated = computed(()=>{
    const token=this.accessToken();
    return !!token && !this.helper.isTokenExpired(token);
  })

  constructor(private helper: JwtHelperService){}

  setToken(authResponse:AuthResponse){
    this.accessToken.set(authResponse.accessToken);
    const decode = this.helper.decodeToken(authResponse.accessToken);
    this.roles.set(decode.roles || []);
    this.expiryTime.set(new Date(decode.exp*1000));

    sessionStorage.setItem('jwt',authResponse.accessToken);
  }
  
  loadFromStorage(){
    const token = sessionStorage.getItem('jwt');
    if(token){
      //this.setToken();
    }
  }

  clearAuth(){
    this.accessToken.set(null);
    this.roles.set([]);
    this.expiryTime.set(null);
    sessionStorage.clear();
  }

  // isAuthenticated():boolean {
  //   const token = this.accessToken();
  //   return !!token && !this.helper.isTokenExpired(token);
  // }
}


