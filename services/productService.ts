import api from '../api/client';
import { Product, ProductVariant } from '../types/product';

export const ProductService = {
  async getProducts(): Promise<Product[]> {
    const response = await api.get('/products');
    return response.data;
  },

  async getProductVariants(productId: number): Promise<ProductVariant[]> {
    const response = await api.get(`/products/${productId}/variants`);
    return response.data.data;
  },
};