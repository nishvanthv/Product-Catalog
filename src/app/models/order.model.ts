import { CartItem } from './cart-item.model';

export interface Order {
  id?: string;
  items: CartItem[];
  totalPrice: number;
  userEmail: string;
  userPhone: string;
  userAddress: string;
  orderDate?: Date;
  status?: 'pending' | 'confirmed' | 'shipped' | 'delivered';
}
