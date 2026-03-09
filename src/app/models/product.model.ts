export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  colors: string[];
  selectedColor?: string;
  description?: string;
  image?: string;
  rating?: number;
}
