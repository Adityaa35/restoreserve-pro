import api from './api';
import { ApiResponse, User } from '@/types';

interface LoginPayload { email: string; password: string; }
interface RegisterPayload { firstName: string; lastName: string; email: string; password: string; phone?: string; role?: string; }
interface AuthData { user: User; accessToken: string; }

export const authService = {
  login: (data: LoginPayload) => api.post<ApiResponse<AuthData>>('/auth/login', data),
  register: (data: RegisterPayload) => api.post<ApiResponse<AuthData>>('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  logoutAll: () => api.post('/auth/logout-all'),
  refresh: () => api.post<ApiResponse<AuthData>>('/auth/refresh'),
  getMe: () => api.get<ApiResponse<{ user: User }>>('/auth/me'),
};