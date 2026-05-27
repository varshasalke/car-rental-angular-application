import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('car-rental');

  constructor(private router: Router){
    
  }
  logout() {

  // remove login data

  localStorage.removeItem(
    'isLoggedIn'
  );

  // redirect to login page

  this.router.navigate(['/']);

}
}
