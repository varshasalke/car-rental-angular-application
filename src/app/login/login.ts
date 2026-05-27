import { Component, signal } from '@angular/core';
import { LoginService } from './login-service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  username = signal('');
  password = signal('');
  loginForm: any;
  search: any;
  constructor(public loginService: LoginService, public fb: FormBuilder, public router: Router) {
    // this.loginForm = this.fb.group({
    //   username: ['', Validators.required],
    //   password: ['', Validators.required]
    // })
 this.search = this.debounce((event: any) => {
    this.searchInput(event);
  }, 300);
  }

  onLogin() {
  this.loginService.login(this.username(), this.password());
   localStorage.setItem(
      'isLoggedIn',
      'true'
    );
  setTimeout(() => {
    if (this.loginService.loginStatus()) {
      this.router.navigate(['/cars']); // go to car page
    }
  }, 300); // small delay for async
}

  // onLogin() {

  //   this.loginService.login(this.loginForm.get('username').value, this.loginForm.get('password').value).subscribe(
  //     (res) => {
  //       console.log("logged in", res);
  //     }
  //   )
  // }

  searchInput(event: any) {
  console.log("searching query", event.target.value);
}

  debounce(func: Function, delay: number) {
  let timer: any;

  return (...args: any[]) => {
    clearTimeout(timer);
    timer = setTimeout(() => func(...args), delay);
  };
}


}
