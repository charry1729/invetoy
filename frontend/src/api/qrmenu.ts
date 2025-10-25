import api from './client';

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  image_url?: string;
  is_available: boolean;
  sort_order: number;
  menu_section_id: string;
  created_at: string;
  updated_at: string;
}

export interface MenuSection {
  id: string;
  name: string;
  description?: string;
  sort_order: number;
  qr_menu_id: string;
  created_at: string;
  updated_at: string;
  items: MenuItem[];
}

export interface QRMenu {
  id: string;
  name: string;
  description?: string;
  status: string;
  business_id: string;
  created_at: string;
  updated_at: string;
  sections: MenuSection[];
}

export interface CreateQRMenuData {
  name: string;
  description?: string;
}

export interface CreateMenuSectionData {
  name: string;
  description?: string;
  sort_order?: number;
}

export interface CreateMenuItemData {
  name: string;
  description?: string;
  price: number;
  image_url?: string;
  sort_order?: number;
}

export const qrMenuAPI = {
  getQRMenus: async (businessId: string): Promise<QRMenu[]> => {
    const response = await api.get(`/qr-menus/?business_id=${businessId}`);
    return response.data;
  },

  getQRMenu: async (id: string): Promise<QRMenu> => {
    const response = await api.get(`/qr-menus/${id}`);
    return response.data;
  },

  createQRMenu: async (businessId: string, data: CreateQRMenuData): Promise<QRMenu> => {
    const response = await api.post(`/qr-menus/?business_id=${businessId}`, data);
    return response.data;
  },

  updateQRMenu: async (id: string, data: Partial<CreateQRMenuData>): Promise<QRMenu> => {
    const response = await api.put(`/qr-menus/${id}`, data);
    return response.data;
  },

  deleteQRMenu: async (id: string): Promise<void> => {
    await api.delete(`/qr-menus/${id}`);
  },

  getMenuSections: async (menuId: string): Promise<MenuSection[]> => {
    const response = await api.get(`/qr-menus/${menuId}/sections`);
    return response.data;
  },

  createMenuSection: async (menuId: string, data: CreateMenuSectionData): Promise<MenuSection> => {
    const response = await api.post(`/qr-menus/${menuId}/sections`, data);
    return response.data;
  },

  getMenuItems: async (sectionId: string): Promise<MenuItem[]> => {
    const response = await api.get(`/qr-menus/sections/${sectionId}/items`);
    return response.data;
  },

  createMenuItem: async (sectionId: string, data: CreateMenuItemData): Promise<MenuItem> => {
    const response = await api.post(`/qr-menus/sections/${sectionId}/items`, data);
    return response.data;
  },

  getPublicMenu: async (menuId: string): Promise<{ menu: QRMenu; sections: MenuSection[] }> => {
    const response = await api.get(`/qr-menus/public/${menuId}`);
    return response.data;
  },
};
