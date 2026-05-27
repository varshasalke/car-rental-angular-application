import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  
  baseUrl = 'http://localhost:3000';
  loginStatus = signal<boolean>(false);
  message = signal<string>('');
  user = signal<any>(null);

  constructor(private http: HttpClient) {}

  login(username: string, password: string): void {
  this.http.get<any[]>(`${this.baseUrl}/users`)?.subscribe(users => {
    const user = users.find(
      u => u.username === username && u.password === password
    );

    if (user) {
      this.loginStatus.set(true);
      this.message.set('Login done');
      this.user.set(user)
    } else {
      this.loginStatus.set(false);
      this.message.set('Invalid username or password');
      this.user.set(null);
    }
  });
}
}
