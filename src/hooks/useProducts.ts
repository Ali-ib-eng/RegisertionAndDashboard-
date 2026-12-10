import { useEffect, useState } from 'react';
import axios from 'axios';
import type { Product } from '../mytypes/product';
import { BASE_URL } from '../constants/constants';
import { authHeaders } from '../Utils/authStorage';
import { getErrorMessage } from '../Utils/getErrorMessage';
export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    axios
      .get<Product[]>(`${BASE_URL}/items`, { headers: authHeaders() })
      .then((res) => !ignore && setProducts(res.data))
      .catch((err) => !ignore && setError(getErrorMessage(err)))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, []);

  return { products, setProducts, loading, error };
}