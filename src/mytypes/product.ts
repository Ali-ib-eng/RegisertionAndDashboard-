export interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  created_at: string;
  updated_at: string;
}

export interface ProductFormValues {
  name: string;
  price: string;
  image: File | null;
}