export interface Product {
  id: string;
  name: string;
  category: string;
  stock: number;
  lowStockThreshold: number;
  price: number;
  expiryDate: string; // ISO string format: "YYYY-MM-DD"
  supplier: string;
  imageUrl?: string;
  variants?: string[];
}

export type Theme = 'light' | 'dark';
export type Language = 'en' | 'hi';

export interface Notification {
  id: number;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}
