import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Cars } from './cars/cars';
import { CarDetails } from './car-details/car-details';
import { CarListBook } from './car-list-book/car-list-book';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'cars', component: Cars },
  {
  path: 'cars/:id',
  component: CarDetails
},
{
  path: 'car-book/:id', component: CarListBook
}
];
