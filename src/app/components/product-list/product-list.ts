import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.products = this.productService.getProducts();
  }

  addToCart(product: Product) {
    if (!product.selectedColor) {
      alert('Please select a color');
      return;
    }
    this.cartService.addToCart(product, product.selectedColor);
    alert(`${product.name} (${product.selectedColor}) added to cart!`);
  }

  getImageName(productName: string): string {
    return productName.toLowerCase().replace(/\s+/g, '') + '.jpg';
  }
}
