export interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
  category: string;
  stock?: number;
}

export interface Pagination<T> {
  content: T[];
  totalProducts: number;
  page: number;
  totalPages: number;
}