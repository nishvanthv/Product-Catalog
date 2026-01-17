import { Injectable } from '@angular/core';
import { CartItem } from '../models/cart-item.model';

@Injectable({
  providedIn: 'root' // <--- This MUST be here to share data across pages
})
export class CartService {
  private items: CartItem[] = [];

  getCartItems(): CartItem[] {
    return this.items;
  }

  addToCart(product: any, selectedColor: string): void {
    const existingItem = this.items.find(item => 
      item.product.id === product.id && item.selectedColor === selectedColor
    );

    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.items.push({ product, quantity: 1, selectedColor });
    }
    console.log('Cart updated:', this.items);
  }
}