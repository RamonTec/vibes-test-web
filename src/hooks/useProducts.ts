
import { useQuery } from '@tanstack/react-query';
import { Product, Pagination } from '../types/products';
import { fetchProducts } from '@/services/products';

interface UseProductsProps {
  searchQuery: string;
  page: number;
  limit: number;
  sort: string;
  order: 'asc' | 'desc';
}

export const useProducts = ({ searchQuery, page, limit, sort, order }: UseProductsProps) => {
  return useQuery<Pagination<Product>>({
    queryKey: ['products', searchQuery, page, limit, sort, order],
    queryFn: () => fetchProducts(searchQuery, page, limit, sort, order),
    staleTime: 1000 * 60 * 5,
  });
};
