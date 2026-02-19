import { apiClient } from './api';

export enum ItemStatus {
  IN_STOCK = 'in_stock',
  NEEDED = 'needed',
}

export interface Item {
  id: number;
  kitchen_id: number;
  name: string;
  quantity_percent: number;
  status: ItemStatus;
  created_at: string;
  updated_at: string;
}

export interface CreateItemRequest {
  kitchen_id: number;
  name: string;
  quantity_percent?: number;
}

export interface UpdateItemRequest {
  name?: string;
  quantity_percent?: number;
  status?: ItemStatus;
}

export interface UpdateQuantityRequest {
  quantity_percent: number;
}

export interface RestockLog {
  id: number;
  item_id: number;
  user_id: number;
  restocked_at: string;
}

export interface ConsumptionLog {
  id: number;
  item_id: number;
  user_id: number;
  amount_percent: number;
  consumed_at: string;
}

export interface CreateConsumptionRequest {
  item_id: number;
  amount_percent: number;
}

// Backend response wrappers
interface ItemsResponse {
  items: Item[];
}

interface ItemResponse {
  item: Item;
}

interface RestockLogsResponse {
  restocks: RestockLog[];
}

interface RestockLogResponse {
  restock: RestockLog;
}

interface ConsumptionLogsResponse {
  consumptions: ConsumptionLog[];
}

interface ConsumptionLogResponse {
  consumption: ConsumptionLog;
}

export const itemService = {
  async getByKitchen(kitchenId: number): Promise<Item[]> {
    const response = await apiClient.get<ItemsResponse>(`/items?kitchen_id=${kitchenId}`);
    return response.items;
  },

  async getById(id: number): Promise<Item> {
    const response = await apiClient.get<ItemResponse>(`/items/${id}`);
    return response.item;
  },

  async create(data: CreateItemRequest): Promise<Item> {
    const response = await apiClient.post<ItemResponse>('/items', data);
    return response.item;
  },

  async update(id: number, data: UpdateItemRequest): Promise<Item> {
    const response = await apiClient.put<ItemResponse>(`/items/${id}`, data);
    return response.item;
  },

  async updateQuantity(id: number, data: UpdateQuantityRequest): Promise<Item> {
    const response = await apiClient.patch<ItemResponse>(`/items/${id}/quantity`, data);
    return response.item;
  },

  async delete(id: number): Promise<void> {
    return apiClient.delete(`/items/${id}`);
  },

  async restock(itemId: number): Promise<RestockLog> {
    const response = await apiClient.post<RestockLogResponse>('/restocks', { item_id: itemId });
    return response.restock;
  },

  async consume(data: CreateConsumptionRequest): Promise<ConsumptionLog> {
    const response = await apiClient.post<ConsumptionLogResponse>('/consumptions', data);
    return response.consumption;
  },

  async getRestockLogs(itemId: number): Promise<RestockLog[]> {
    const response = await apiClient.get<RestockLogsResponse>(`/restocks?item_id=${itemId}`);
    return response.restocks;
  },

  async getConsumptionLogs(itemId: number): Promise<ConsumptionLog[]> {
    const response = await apiClient.get<ConsumptionLogsResponse>(`/consumptions?item_id=${itemId}`);
    return response.consumptions;
  },
};
