import { CommonModule } from '@angular/common';
import { Component, signal, ViewChild, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CarsService } from '../cars/cars-service';
import { UserDetailsBooking } from '../user-details-booking/user-details-booking';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Location } from '@angular/common';

@Component({
  selector: 'app-car-list-book',
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './car-list-book.html',
  styleUrl: './car-list-book.css',
})
export class CarListBook {
 showPopup = signal(false);

 @ViewChild('container',{
    read: ViewContainerRef
  })
  container!: ViewContainerRef;
userDetailsForm = new FormGroup({
    userName: new FormControl('',[Validators.required]),
    address: new FormControl('',[Validators.required]),
    paymentMode: new FormControl('', [Validators.required])
  });
  selectedCar = signal<any | null>(null);
  constructor(public router: ActivatedRoute,public carDetailsService: CarsService, private route: Router,
    private location: Location
  ){

  }

  ngOnInit(){
    const id = this.router.snapshot.paramMap.get('id');
  console.log(id);
  this.selectedCar.set(this.carDetailsService.getCarById(id));
  console.log(this.selectedCar(),"seleced");
  this.openPopup(this.selectedCar());
  
  }

  openPopup(car: any) {
    this.selectedCar.set(car);
    this.showPopup.set(true);
  }

  closePopup() {
    this.showPopup.set(false);
    this.location.back();
  }

  loadComponent(){
    console.log("clicked");
    let payload = {
      uname: this.userDetailsForm.get('userName')?.value,
      address: this.userDetailsForm.get('address')?.value,
      payment: this.userDetailsForm.get('paymentMode')?.value,
      carName: this.selectedCar()?.name,
      id: this.selectedCar()?.id
    }
    this.carDetailsService.saveDetails(payload).subscribe({
      next: (res: any) => {
            console.log(res);
            this.updateCarStatus();
            alert('Booking Done');
      },
      error : (err: any) => {
        console.log(err)
      }
    })
    // this.container.clear();
    // this.showPopup.set(false);
    // this.container.createComponent(UserDetailsBooking)
  }

  updateCarStatus() {

  const carId = this.selectedCar()?.id;

  this.carDetailsService
  .updateCars(
    carId
  )
  .subscribe({
    next: (res) => {
      alert('Booking Done Successfully');
    }
  });

}
}
