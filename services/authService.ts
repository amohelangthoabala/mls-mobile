import api from '../api/client';
import { LoginResponse } from '../types/auth';

export const login = (phone: string, password: string) =>
  api.post<LoginResponse>('/login', { phone, password });

export const logout = () => api.post('/logout');
