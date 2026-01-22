import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserLogin } from '../interface/userForm';
import { Observable } from 'rxjs';
import { AuthResponse } from '../interface/auth-response';

@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  
  constructor(private httpClient: HttpClient){}

  userLogin(user:UserLogin):Observable<AuthResponse>{
    return this.httpClient.post<AuthResponse>('http://localhost:8081/api/auth/login',user);
  }
}
