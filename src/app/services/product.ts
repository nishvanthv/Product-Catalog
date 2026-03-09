import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, map } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private productsUrl = 'assets/data/products.json';
  private productsCache: Product[] | null = null;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  getProducts(): Observable<Product[]> {
    // If on browser and have cached data, return it
    if (isPlatformBrowser(this.platformId) && this.productsCache) {
      return of(this.productsCache);
    }

    // For SSR, return mock data immediately
    if (!isPlatformBrowser(this.platformId)) {
      return of(this.getMockProducts());
    }

    // On browser, fetch from server
    return this.http.get<{ products: Product[] }>(this.productsUrl).pipe(
      map(response => {
        this.productsCache = response.products;
        return response.products;
      }),
      catchError(error => {
        console.error('Error fetching products:', error);
        // Fallback to mock data
        const mockData = this.getMockProducts();
        this.productsCache = mockData;
        return of(mockData);
      })
    );
  }

  /**
   * Get mock products for fallback/SSR
   */
  private getMockProducts(): Product[] {
    return [
      { id: 1, name: 'Laptop Pro 15', category: 'Electronics', price: 55000, colors: ['Silver', 'Black', 'Space Gray'], description: 'High-performance laptop', image: 'laptop.jpg', rating: 4.5 },
      { id: 2, name: 'Wireless Headphones', category: 'Audio', price: 2000, colors: ['Black', 'White', 'Blue'], description: 'Premium wireless headphones', image: 'headphones.jpg', rating: 4.2 },
      { id: 3, name: 'Smartphone X', category: 'Electronics', price: 45000, colors: ['Midnight', 'Silver', 'Gold'], description: 'Latest flagship smartphone with 108MP camera', image: 'phone.jpg', rating: 4.7 },
      { id: 4, name: 'USB-C Cable', category: 'Accessories', price: 500, colors: ['Black', 'White'], description: 'Fast charging USB-C cable', image: 'cable.jpg', rating: 4.0 },
      { id: 5, name: 'Portable Charger', category: 'Accessories', price: 3500, colors: ['Black', 'White', 'Red'], description: '20000mAh power bank', image: 'charger.jpg', rating: 4.3 },
      { id: 6, name: 'Mechanical Keyboard', category: 'Accessories', price: 8000, colors: ['Black', 'White', 'RGB'], description: 'RGB mechanical keyboard', image: 'keyboard.jpg', rating: 4.6 },
      { id: 7, name: 'Wireless Mouse', category: 'Accessories', price: 1500, colors: ['Black', 'White', 'Gray'], description: 'Ergonomic wireless mouse', image: 'mouse.jpg', rating: 4.1 },
      { id: 8, name: 'Monitor 27 Inch 4K', category: 'Electronics', price: 25000, colors: ['Black'], description: '4K IPS monitor', image: 'monitor.jpg', rating: 4.4 },
      { id: 9, name: 'Tablet Pro', category: 'Electronics', price: 35000, colors: ['Silver', 'Gray'], description: '11-inch tablet with M1 chip', image: 'tablet.jpg', rating: 4.5 },
      { id: 10, name: 'Laptop Stand', category: 'Accessories', price: 2500, colors: ['Silver', 'Gray', 'Black'], description: 'Adjustable aluminum laptop stand', image: 'stand.jpg', rating: 4.2 }
    ];
  }

  /**
   * Get a single product by ID
   */
  getProductById(id: number): Observable<Product | undefined> {
    return this.getProducts().pipe(
      map(products => products.find(p => p.id === id)),
      catchError(() => of(undefined))
    );
  }

  /**
   * Get unique categories from all products
   */
  getCategories(): Observable<string[]> {
    return this.getProducts().pipe(
      map(products => Array.from(new Set(products.map(p => p.category)))),
      catchError(() => of([]))
    );
  }
}

