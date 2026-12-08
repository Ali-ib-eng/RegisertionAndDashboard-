import api from "../api/axios";
import type { Product, ProductFormValues } from "./product";


export const getProducts = async () => {
  const { data } = await api.get<Product[]>('/items');
  return data;
};

export const addProduct = async ({ name, price, image }: ProductFormValues) => {
  const formData = new FormData();
  formData.append('name', name);
  formData.append('price', price);
  if (image) formData.append('image', image);

  const { data } = await api.post('/items', formData);
  return data;
};