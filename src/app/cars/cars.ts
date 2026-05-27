import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { CarsService } from './cars-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cars',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './cars.html',
  styleUrl: './cars.css',
})
export class Cars {
  cars = signal<any[]>([]);
  carBook = signal('');

  // ✅ Filters
  searchText = signal('');
  fuelFilter = signal('');

  // ✅ Filtered cars
  filteredCars = computed(() => {
    return this.carsService.cars()?.filter((car: any) => {

      const nameMatch = car.name
        ?.toLowerCase()
        .includes(this.searchText().toLowerCase());

      const fuelMatch = this.fuelFilter()
        ? car.fuel === this.fuelFilter()
        : true;

      return nameMatch && fuelMatch;
    });
  });

  // ngOnInit() {
  //   // load data
  //   this.carService.getCars().subscribe(data => {
  //     this.cars.set(data);
  //   });
  // }

  constructor(public carsService: CarsService,  public router: Router) { }
  ngOnInit() {
    this.carsService.getCars();
  }

  openCarDetails(car: any){
     setTimeout(() => {
    // if (this.loginService.loginStatus()) {
      this.router.navigate(['/cars', car.id]); // go to car page
    // }
  }, 300);
  }

  onBookClick(car: any){

console.log(car);
    this.router.navigate(['/car-book', car.id]);
  }
}
