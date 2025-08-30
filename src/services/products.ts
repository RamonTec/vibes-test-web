import { Pagination, Product } from "@/types/products";
import axios from "axios";

export const fetchProducts = async (
  searchQuery: string, 
  page: number, 
  limit: number, 
  sort: string = 'name',
  order: 'asc' | 'desc' = 'asc'
): Promise<Pagination<Product>> => {
  const { data } = await axios.get('http://localhost:3001/products', {
    params: {
      q: searchQuery,
      page,
      limit,
      sort,
      order,
    },
  });

  return data;
};
