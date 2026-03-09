import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatBadgeModule } from '@angular/material/badge';
import { Observable } from 'rxjs';

import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product';
import { CartService } from '../../services/cart';
import { ProductFilterPipe } from '../../pipes/product-filter.pipe';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatSnackBarModule,
    MatBadgeModule,
    ProductFilterPipe
  ],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductListComponent implements OnInit {
  products$: Observable<any>;
  products: Product[] = [];
  categories: string[] = [];
  searchTerm: string = '';
  selectedCategory: string = '';
  selectedColors: { [key: number]: string } = {};
  quantities: { [key: number]: number } = {};

  constructor(
    private productService: ProductService,
    public cartService: CartService,
    private snackBar: MatSnackBar
  ) {
    this.products$ = this.productService.getProducts();
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  /**
   * Load products from service
   */
  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (products: Product[]) => {
        this.products = products;
        this.extractCategories();
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.snackBar.open('Error loading products', 'Close', { duration: 3000 });
      }
    });
  }

  /**
   * Extract unique categories from products
   */
  extractCategories(): void {
    this.categories = Array.from(new Set(this.products.map(p => p.category)));
  }

  /**
   * Add product to cart
   */
  addToCart(product: Product): void {
    const selectedColor = this.selectedColors[product.id];
    const quantity = this.quantities[product.id] || 1;

    if (!selectedColor) {
      this.snackBar.open('Please select a color', 'Close', { duration: 3000 });
      return;
    }

    if (quantity <= 0) {
      this.snackBar.open('Please select a valid quantity', 'Close', { duration: 3000 });
      return;
    }

    this.cartService.addToCart(product, selectedColor, quantity);
    this.snackBar.open(
      `${product.name} (${selectedColor}) x${quantity} added to cart!`,
      'Close',
      { duration: 3000 }
    );

    // Reset selections
    this.selectedColors[product.id] = '';
    this.quantities[product.id] = 1;
  }

  /**
   * Get image filename for product
   */
  getImageName(productName: string): string {
    return productName.toLowerCase().replace(/\s+/g, '') + '.jpg';
  }

  /**
   * Get display image path
   */
  getImagePath(product: Product): string {
    return `assets/images/${product.image || this.getImageName(product.name)}`;
  }

  /**
   * Initialize quantity for product
   */
  initializeQuantity(productId: number): void {
    if (!this.quantities[productId]) {
      this.quantities[productId] = 1;
    }
  }

  /**
   * Increment quantity
   */
  incrementQuantity(productId: number): void {
    this.initializeQuantity(productId);
    this.quantities[productId]++;
  }

  /**
   * Decrement quantity
   */
  decrementQuantity(productId: number): void {
    this.initializeQuantity(productId);
    if (this.quantities[productId] > 1) {
      this.quantities[productId]--;
    }
  }
}
