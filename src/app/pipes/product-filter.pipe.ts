import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../models/product.model';

@Pipe({
  name: 'productFilter',
  standalone: true
})
export class ProductFilterPipe implements PipeTransform {
  /**
   * Filter products by name, category
   * @param products - Array of products
   * @param searchTerm - Search term to filter by
   * @param category - Category to filter by (optional)
   */
  transform(products: Product[], searchTerm: string = '', category: string = ''): Product[] {
    if (!products) {
      return [];
    }

    let filtered = products;

    // Filter by search term (name or description)
    if (searchTerm && searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(term) ||
        (product.description && product.description.toLowerCase().includes(term))
      );
    }

    // Filter by category
    if (category && category.trim()) {
      filtered = filtered.filter(product =>
        product.category.toLowerCase() === category.toLowerCase()
      );
    }

    return filtered;
  }
}
