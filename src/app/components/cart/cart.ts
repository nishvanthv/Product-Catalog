import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart';
import { CartItem } from '../../models/cart-item.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  totalPrice = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    // 1. Get the items
    this.cartItems = this.cartService.getCartItems();
    
    // 2. Calculate total immediately
    this.calculateTotal();
    
    // 3. Debug: See if data actually arrived
    console.log('CartComponent loaded with items:', this.cartItems);
  }

  calculateTotal(): void {
    this.totalPrice = this.cartItems.reduce(
      (sum, item) => sum + (item.product.price * item.quantity),
      0
    );
  }
}