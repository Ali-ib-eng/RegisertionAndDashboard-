import type { ProductFormValues } from "../mytypes/product";


export function buildProductFormData({ name, price, image }: ProductFormValues) {
  const formData = new FormData();
  formData.append('name', name);
  formData.append('price', price);
  if (image) formData.append('image', image);
  return formData;
}