import axios from 'axios';
import { getToken } from '../Utils/authStorage';
const api = axios.create({
  baseURL: 'https://dashboard-back-api.wasmer.app/api',
  headers: { Accept: 'application/json' },
});
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;