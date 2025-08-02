import { useQuery } from '@tanstack/react-query';
import type { Product } from '@shared/schema';
import { productSchema } from '@shared/schema';
import { z } from 'zod';

const productsArraySchema = z.array(productSchema);

export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: async (): Promise<Product[]> => {
      const response = await fetch('https://fakestoreapi.com/products');
      
      if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      
      // Validate the response data
      try {
        return productsArraySchema.parse(data);
      } catch (error) {
        throw new Error('Invalid product data received from API');
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
}
