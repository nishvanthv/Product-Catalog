import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Observable } from 'rxjs';

import { CartService } from '../../services/cart';
import { CartItem } from '../../models/cart-item.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatInputModule,
    MatSnackBarModule
  ],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent implements OnInit {
  cartItems$: Observable<CartItem[]>;
  cartItems: CartItem[] = [];
  totalPrice = 0;
  displayedColumns: string[] = ['image', 'name', 'color', 'price', 'quantity', 'subtotal', 'actions'];

  constructor(
    private cartService: CartService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.cartItems$ = this.cartService.getCartItems$();
  }

  ngOnInit(): void {
    this.loadCart();
  }

  /**
   * Load cart items from service
   */
  loadCart(): void {
    this.cartService.getCartItems$().subscribe(items => {
      this.cartItems = items;
      this.calculateTotal();
    });
  }

  /**
   * Calculate total price
   */
  calculateTotal(): void {
    this.totalPrice = this.cartService.getTotalPrice();
  }

  /**
   * Remove item from cart
   */
  removeFromCart(item: CartItem): void {
    this.cartService.removeFromCart(item);
    this.snackBar.open(`${item.product.name} removed from cart`, 'Close', { duration: 2000 });
  }

  /**
   * Update quantity of item
   */
  updateQuantity(item: CartItem, newQuantity: number): void {
    if (newQuantity <= 0) {
      this.removeFromCart(item);
    } else {
      this.cartService.updateQuantity(item, newQuantity);
    }
  }

  /**
   * Increment quantity
   */
  incrementQuantity(item: CartItem): void {
    this.updateQuantity(item, item.quantity + 1);
  }

  /**
   * Decrement quantity
   */
  decrementQuantity(item: CartItem): void {
    this.updateQuantity(item, item.quantity - 1);
  }

  /**
   * Clear entire cart
   */
  clearCart(): void {
    if (confirm('Are you sure you want to clear your cart?')) {
      this.cartService.clearCart();
      this.snackBar.open('Cart cleared', 'Close', { duration: 2000 });
    }
  }

  /**
   * Proceed to checkout
   */
  proceedToCheckout(): void {
    if (this.cartItems.length === 0) {
      this.snackBar.open('Your cart is empty', 'Close', { duration: 2000 });
      return;
    }
    this.router.navigate(['/checkout']);
  }

  /**
   * Continue shopping
   */
  continueShopping(): void {
    this.router.navigate(['/products']);
  }
}
