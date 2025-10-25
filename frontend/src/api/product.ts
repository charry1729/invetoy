import api from './client';

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  cost_price?: number;
  category: 'FOOD' | 'BEVERAGE' | 'GROCERY' | 'HOUSEHOLD' | 'OTHER';
  unit: 'PIECE' | 'KG' | 'LITER' | 'GRAM' | 'ML' | 'PACKET' | 'BOX';
  stock_quantity: number;
  min_stock_level: number;
  is_available: boolean;
  image_url?: string;
  created_at: string;
  updated_at: string;
  business_id: string;
}

export interface CreateProductData {
  name: string;
  description?: string;
  price: number;
  cost_price?: number;
  category: 'FOOD' | 'BEVERAGE' | 'GROCERY' | 'HOUSEHOLD' | 'OTHER';
  unit: 'PIECE' | 'KG' | 'LITER' | 'GRAM' | 'ML' | 'PACKET' | 'BOX';
  stock_quantity?: number;
  min_stock_level?: number;
  image_url?: string;
}

export interface UpdateProductData {
  name?: string;
  description?: string;
  price?: number;
  cost_price?: number;
  category?: 'FOOD' | 'BEVERAGE' | 'GROCERY' | 'HOUSEHOLD' | 'OTHER';
  unit?: 'PIECE' | 'KG' | 'LITER' | 'GRAM' | 'ML' | 'PACKET' | 'BOX';
  stock_quantity?: number;
  min_stock_level?: number;
  is_available?: boolean;
  image_url?: string;
}

export const productAPI = {
  getProducts: async (businessId: string): Promise<Product[]> => {
    const response = await api.get(`/products/?business_id=${businessId}`);
    return response.data;
  },

  getProduct: async (id: string): Promise<Product> => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  createProduct: async (businessId: string, data: CreateProductData): Promise<Product> => {
    const response = await api.post(`/products/?business_id=${businessId}`, data);
    return response.data;
  },

  updateProduct: async (id: string, data: UpdateProductData): Promise<Product> => {
    const response = await api.put(`/products/${id}`, data);
    return response.data;
  },

  deleteProduct: async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
  },
};
