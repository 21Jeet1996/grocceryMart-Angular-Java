import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateChild, GuardResult, MaybeAsync, Router, RouterStateSnapshot } from '@angular/router';
import { AuthSecurity } from './auth-security';

@Injectable({
  providedIn: 'root',
})
export class AuthGuardService implements CanActivateChild{

  constructor(private authsecurit:AuthSecurity, private router:Router ){}

  canActivateChild():boolean{
   if(!this.authsecurit.isAuthenticated()){
    this.router.navigate(['/login']);
    return false;
   }
   return true;
  }
  
}
