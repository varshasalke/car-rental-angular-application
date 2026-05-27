import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CarsService } from '../cars/cars-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule, JsonPipe } from '@angular/common';

@Component({
  selector: 'app-car-details',
  imports: [JsonPipe, CommonModule],
    standalone: true,
  templateUrl: './car-details.html',
  styleUrl: './car-details.css',
})
export class CarDetails {
cars = signal<any | null>(null);

//   private route = inject(ActivatedRoute);
//   private carsService = inject(CarsService);
//      carDetails = signal({});
//   // ✅ Convert route params → signal
//   paramMap = toSignal(this.route.paramMap);

//   // ✅ Extract car ID
//   carId = computed(() => {
//   const id = this.paramMap()?.get('id');
//   console.log('route id:', id);
//   return id;
// });
    
//   // ✅ Get full car data
//   car = computed(() => {
//   const id = Number(this.carId());
//   const result = this.carsService.getCarById(id);

//   console.log('car found:', result);

//   return result;
// });

constructor(public router: ActivatedRoute, public carDetailsService: CarsService){

}
ngOnInit() {
  const id = this.router.snapshot.paramMap.get('id');
  console.log(id);
  this.cars.set(this.carDetailsService.getCarById(id));
  console.log(this.cars());
  console.log(this.cars().name)
}


}
