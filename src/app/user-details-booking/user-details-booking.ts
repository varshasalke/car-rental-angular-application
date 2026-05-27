import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-details-booking',
  imports: [ReactiveFormsModule],
  templateUrl: './user-details-booking.html',
  styleUrl: './user-details-booking.css',
})
export class UserDetailsBooking {
  userDetailsForm = new FormGroup({
    userName: new FormControl(),
    address: new FormControl(),
    payment: new FormControl()
  });

}
