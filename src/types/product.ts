
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  category: string;
  brand: string;
  rating: number;
  reviewCount: number;
  stock: number;
  dateAdded: string;
  prime: boolean;
  freeShipping: boolean;
  images?: string[];
  features?: string[];
  inStock: boolean;
}
