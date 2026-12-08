import type { LoginResponse } from '../mytypes/auth';
import type { FormValues } from '../mytypes/form';
import api from './axios';
export const loginRequest = async (email: string, password: string) => {
  const formData = new FormData();
  formData.append('email', email);
  formData.append('password', password);
  const { data } = await api.post<LoginResponse>('/login', formData);
  return data;
};
export const registerRequest = async (values: FormValues) => {
  const formData = new FormData();
  Object.entries(values).forEach(([key, value]) => {
    if (value !== null) formData.append(key, value);
  });

  const { data } = await api.post('/register', formData);
  return data;
};

export const logoutRequest = () => api.post('/logout');