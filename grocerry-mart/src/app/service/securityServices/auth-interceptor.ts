import { HttpEvent, HttpHandler, HttpInterceptor, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthSecurity } from './auth-security';


export const AuthInterceptor:HttpInterceptorFn = (req,next)=>{
  const authSecurit = inject(AuthSecurity);
  const token = authSecurit.accessToken();
  const isPublic = req.url.includes('/login') || req.url.includes('/signup') || req.url.includes('/getProducts');
  if(token && !isPublic){
    req = req.clone({
      setHeaders:{Authorization: `Bearer ${token}`}
    });
  }
  return next(req);
}

// @Injectable({
//   providedIn: 'root',
// })
// export class AuthInterceptor implements HttpInterceptor{

//   constructor(private authSecurity:AuthSecurity){}

//   intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
//     const token = this.authSecurity.accessToken();

//     const isPublic = req.url.includes('/login') || req.url.includes('/signup') || req.url.includes('/getProducts');

//     if(token && !isPublic){
//       req = req.clone({
//         setHeaders:{Authorization: `Bearer ${token}`}
//       })
//     }
//     throw new Error('Method not implemented.');
//     return next.handle(req);
//   }
  
// }
