export interface UserLogin {
    email: string;
    password: string;
}

// export class LoginFormComponent {
//     loginModel = signal<UserLogin>({
//         email: '',
//         password: ''
//     });

//     loginForm$ = toObservable(this.loginModel);
// }