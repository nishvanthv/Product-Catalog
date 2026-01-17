import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  // In your ProductService
getProducts(): Product[] {
  return [
    { id: 1, name: 'Laptop', price: 55000, colors: ['Black', 'Silver', 'Blue'], selectedColor: 'Silver' },
    { id: 2, name: 'Headphones', price: 2000, colors: ['Red', 'Black'], selectedColor: 'Red' }
  ];
}
}
