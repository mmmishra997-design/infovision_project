import api from '../../api/api';
import { Product } from '../../types';

export const productsApi = {
  fetchAll: async (): Promise<Product[]> => {
    const res = await api.get<Product[]>('/products');
    return res.data;
  },
  fetchById: async (id: number): Promise<Product> => {
    const res = await api.get<Product>(`/products/${id}`);
    return res.data;
  },
  create: async (product: Product): Promise<Product> => {
    const res = await api.post<Product>('/products', product);
    return res.data;
  },
};
