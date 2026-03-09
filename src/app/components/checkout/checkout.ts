import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';

import { CartService } from '../../services/cart';
import { CartItem } from '../../models/cart-item.model';
import { Order } from '../../models/order.model';
import { ValidatorsService } from '../../services/validators';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatToolbarModule,
    MatSnackBarModule,
    MatIconModule
  ],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css']
})
export class CheckoutComponent implements OnInit {
  checkoutForm!: FormGroup;
  cartItems: CartItem[] = [];
  totalPrice = 0;
  isProcessing = false;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private validatorsService: ValidatorsService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.loadCartItems();
  }

  /**
   * Initialize the checkout form
   */
  private initializeForm(): void {
    this.checkoutForm = this.fb.group({
      email: ['', [Validators.required, this.validatorsService.emailValidator()]],
      phone: ['', [Validators.required, this.validatorsService.phoneValidator()]],
      address: ['', [Validators.required, Validators.minLength(10)]],
      city: ['', [Validators.required, Validators.minLength(2)]],
      state: ['', [Validators.required, Validators.minLength(2)]],
      zipCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]]
    });
  }

  /**
   * Load cart items from service
   */
  private loadCartItems(): void {
    this.cartService.getCartItems$().subscribe(items => {
      this.cartItems = items;
      this.totalPrice = this.cartService.getTotalPrice();

      if (this.cartItems.length === 0) {
        this.snackBar.open('Your cart is empty', 'Close', { duration: 2000 });
        this.router.navigate(['/products']);
      }
    });
  }

  /**
   * Place order
   */
  placeOrder(): void {
    if (this.checkoutForm.invalid) {
      this.snackBar.open('Please fill in all required fields correctly', 'Close', { duration: 3000 });
      return;
    }

    this.isProcessing = true;

    const order: Order = {
      items: this.cartItems,
      totalPrice: this.totalPrice,
      userEmail: this.checkoutForm.value.email,
      userPhone: this.checkoutForm.value.phone,
      userAddress: this.checkoutForm.value.address,
      orderDate: new Date()
    };

    // Simulate order placement (in real app, would call API)
    setTimeout(() => {
      this.isProcessing = false;
      // Clear cart
      this.cartService.clearCart();
      // Show success message
      this.snackBar.open('Order placed successfully!', 'Close', { duration: 3000 });
      // Navigate to products
      this.router.navigate(['/products']);
    }, 1500);
  }

  /**
   * Cancel checkout
   */
  cancel(): void {
    this.router.navigate(['/cart']);
  }

  /**
   * Get form validation errors
   */
  getErrorMessage(fieldName: string): string {
    const control = this.checkoutForm.get(fieldName);
    if (!control || !control.errors) {
      return '';
    }

    if (control.hasError('required')) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
    }
    if (control.hasError('invalidEmail')) {
      return 'Please enter a valid email address';
    }
    if (control.hasError('invalidPhone')) {
      return 'Please enter a valid 10-digit phone number';
    }
    if (control.hasError('minlength')) {
      return `${fieldName} must be at least ${control.errors['minlength'].requiredLength} characters`;
    }
    if (control.hasError('pattern')) {
      return `${fieldName} format is invalid`;
    }

    return 'Invalid input';
  }
}

