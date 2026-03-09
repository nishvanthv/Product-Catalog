import { Product } from './product.model';

export interface CartItem {
  product: Product;
  selectedColor: string;
  quantity: number;
  addedAt?: Date;
}
