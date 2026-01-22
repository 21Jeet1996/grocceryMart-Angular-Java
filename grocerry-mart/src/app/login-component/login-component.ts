import { Component, OnInit, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { UserLogin } from '../interface/userForm';
import { LoadingService } from '../service/loading-service';
import { AuthResponse } from '../interface/auth-response';
import { AuthSecurity } from '../service/securityServices/auth-security';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-component',
  imports: [ReactiveFormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent implements OnInit {

  loginForm;
  authResponse: AuthResponse | null = null;
  error: string='';

  constructor(private formBuilder: FormBuilder, private loadingService: LoadingService, private authSecurity:AuthSecurity,
    private router:Router) {
    this.loginForm = this.formBuilder.nonNullable.group<UserLogin>({
      email: "",
      password: ""
    });
  }

  ngOnInit(): void {
    // this.loginForm.reset({ email: '', password: '' });
  }

  // ngAfterViewInit(): void {
  //   setTimeout(() => {
  //     this.loginForm.reset({ email: '', password: '' });
  //   }, 0);
  // }

  onSubmit() {
    if (this.loginForm.valid) {
      const loginData: UserLogin = this.loginForm.getRawValue();
      this.loadingService.userLogin(loginData).subscribe(data => {
        this.authResponse=data;
        this.authSecurity.setToken(this.authResponse);
        console.log("submit succesfully", this.authResponse);
        this.router.navigate(['home']);
      },err=>{
        this.error= err;
        this.router.navigate(['login']);
      });
      
    }
  }
}
