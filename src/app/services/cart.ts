import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  public cartItems$ = this.cartItemsSubject.asObservable();

  constructor() {
    // Load cart from localStorage on initialization
    this.loadCartFromLocalStorage();
  }

  /**
   * Get cart items as Observable
   */
  getCartItems$(): Observable<CartItem[]> {
    return this.cartItems$;
  }

  /**
   * Get current cart items (synchronous)
   */
  getCartItems(): CartItem[] {
    return this.cartItemsSubject.getValue();
  }

  /**
   * Add product to cart
   */
  addToCart(product: Product, selectedColor: string, quantity: number = 1): void {
    const currentItems = this.cartItemsSubject.getValue();
    const existingItem = currentItems.find(item =>
      item.product.id === product.id && item.selectedColor === selectedColor
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      currentItems.push({
        product,
        selectedColor,
        quantity,
        addedAt: new Date()
      });
    }

    this.cartItemsSubject.next([...currentItems]);
    this.saveCartToLocalStorage();
  }

  /**
   * Remove item from cart
   */
  removeFromCart(item: CartItem): void {
    const currentItems = this.cartItemsSubject.getValue();
    const index = currentItems.findIndex(cartItem =>
      cartItem.product.id === item.product.id && cartItem.selectedColor === item.selectedColor
    );

    if (index > -1) {
      currentItems.splice(index, 1);
      this.cartItemsSubject.next([...currentItems]);
      this.saveCartToLocalStorage();
    }
  }

  /**
   * Update quantity of an item in cart
   */
  updateQuantity(item: CartItem, quantity: number): void {
    const currentItems = this.cartItemsSubject.getValue();
    const cartItem = currentItems.find(cartItem =>
      cartItem.product.id === item.product.id && cartItem.selectedColor === item.selectedColor
    );

    if (cartItem) {
      if (quantity <= 0) {
        this.removeFromCart(cartItem);
      } else {
        cartItem.quantity = quantity;
        this.cartItemsSubject.next([...currentItems]);
        this.saveCartToLocalStorage();
      }
    }
  }

  /**
   * Clear all items from cart
   */
  clearCart(): void {
    this.cartItemsSubject.next([]);
    this.saveCartToLocalStorage();
  }

  /**
   * Get total price of cart
   */
  getTotalPrice(): number {
    return this.getCartItems().reduce((total, item) =>
      total + (item.product.price * item.quantity), 0
    );
  }

  /**
   * Get total number of items in cart
   */
  getTotalItems(): number {
    return this.getCartItems().reduce((total, item) => total + item.quantity, 0);
  }

  /**
   * Save cart to localStorage
   */
  private saveCartToLocalStorage(): void {
    if (this.isLocalStorageAvailable()) {
      try {
        localStorage.setItem('cart', JSON.stringify(this.getCartItems()));
      } catch (error) {
        console.error('Error saving cart to localStorage:', error);
      }
    }
  }

  /**
   * Load cart from localStorage
   */
  private loadCartFromLocalStorage(): void {
    if (this.isLocalStorageAvailable()) {
      try {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
          const items = JSON.parse(savedCart) as CartItem[];
          this.cartItemsSubject.next(items);
        }
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }

  /**
   * Check if localStorage is available (not during SSR)
   */
  private isLocalStorageAvailable(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }
}

