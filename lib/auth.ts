import { apiClient } from './api';

export interface User {
  id: number;
  display_name: string;
  kitchen_id: number;
  created_at: string;
}

export interface LoginRequest {
  display_name: string;
  kitchen_code: string;
  password: string;
}

export interface RegisterRequest {
  display_name: string;
  kitchen_code: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  user: User;
}

export const authService = {
  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/register', data);
    apiClient.setTokens(response.access_token, response.refresh_token);
    return response;
  },

  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/login', data);
    apiClient.setTokens(response.access_token, response.refresh_token);
    return response;
  },

  async logout(): Promise<void> {
    apiClient.clearTokens();
  },

  async getCurrentUser(): Promise<User> {
    return apiClient.get<User>('/auth/me');
  },

  isAuthenticated(): boolean {
    return apiClient.getAccessToken() !== null;
  },
};
