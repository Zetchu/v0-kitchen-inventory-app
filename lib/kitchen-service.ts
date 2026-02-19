import { apiClient } from './api';

export interface Kitchen {
  id: number;
  name: string;
  code: string;  // Backend returns 'code', not 'kitchen_code'
  created_at: string;
}

export interface CreateKitchenRequest {
  name: string;
}

export interface UpdateKitchenRequest {
  name: string;
}

// Backend response wrappers
interface KitchenResponse {
  kitchen: Kitchen;
}

interface KitchensResponse {
  kitchens: Kitchen[];
}

export const kitchenService = {
  async getAll(): Promise<Kitchen[]> {
    const response = await apiClient.get<KitchensResponse>('/kitchens');
    return response.kitchens;
  },

  async getById(id: number): Promise<Kitchen> {
    const response = await apiClient.get<KitchenResponse>(`/kitchens/${id}`);
    return response.kitchen;
  },

  async getByCode(code: string): Promise<Kitchen> {
    const response = await apiClient.get<KitchenResponse>(`/kitchens/code/${code}`);
    return response.kitchen;
  },

  async create(data: CreateKitchenRequest): Promise<Kitchen> {
    const response = await apiClient.post<KitchenResponse>('/kitchens', data);
    return response.kitchen;
  },

  async update(id: number, data: UpdateKitchenRequest): Promise<Kitchen> {
    const response = await apiClient.put<KitchenResponse>(`/kitchens/${id}`, data);
    return response.kitchen;
  },

  async delete(id: number): Promise<void> {
    return apiClient.delete(`/kitchens/${id}`);
  },
};
