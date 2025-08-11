import { useQuery } from '@tanstack/react-query';
import { ProductService } from '../services/productService';
import { Product } from '../types/product';

export const useProducts = () => {
  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      const response = await ProductService.getProducts();
      // Laravel wraps in { data: [...] }, unwrap here
      return response.data;
    },
  });
};