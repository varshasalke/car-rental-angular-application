import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CarsService {
  baseUrl = 'http://localhost:3000';
cars = signal<any[]>([]);
  constructor(private http: HttpClient) {}
  getCars() {
    this.http.get<any[]>('http://localhost:3000/cars')
      .subscribe(data => {
        this.cars.set(data);
      });
  }

  getCarById(id: any) {
  return this.cars().find((c: any) => c.id === id);
}

saveDetails(data: any) {
  return this.http.post('http://localhost:3000/bookings',data);
}

updateCars(id: any) {
  return this.http.patch(`http://localhost:3000/cars/${id}`, {
        available: false
      })
}
}
