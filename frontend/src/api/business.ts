import api from './client';

export interface Business {
  id: string;
  name: string;
  description?: string;
  type: 'RESTAURANT' | 'KIRANA' | 'BOTH';
  is_active: boolean;
  subscription_tier: 'FREE' | 'PRO' | 'BUSINESS' | 'ENTERPRISE';
  address?: string;
  phone?: string;
  email?: string;
  created_at: string;
  updated_at: string;
  user_id: string;
}

export interface CreateBusinessData {
  name: string;
  description?: string;
  type: 'RESTAURANT' | 'KIRANA' | 'BOTH';
  address?: string;
  phone?: string;
  email?: string;
}

export interface UpdateBusinessData {
  name?: string;
  description?: string;
  type?: 'RESTAURANT' | 'KIRANA' | 'BOTH';
  address?: string;
  phone?: string;
  email?: string;
  is_active?: boolean;
  subscription_tier?: 'FREE' | 'PRO' | 'BUSINESS' | 'ENTERPRISE';
}

export const businessAPI = {
  getBusinesses: async (): Promise<Business[]> => {
    const response = await api.get('/businesses/');
    return response.data;
  },

  getBusiness: async (id: string): Promise<Business> => {
    const response = await api.get(`/businesses/${id}`);
    return response.data;
  },

  createBusiness: async (data: CreateBusinessData): Promise<Business> => {
    const response = await api.post('/businesses/', data);
    return response.data;
  },

  updateBusiness: async (id: string, data: UpdateBusinessData): Promise<Business> => {
    const response = await api.put(`/businesses/${id}`, data);
    return response.data;
  },

  deleteBusiness: async (id: string): Promise<void> => {
    await api.delete(`/businesses/${id}`);
  },
};
