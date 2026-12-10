import { useEffect, useState } from 'react';
import axios from 'axios';
import type { Product } from '../mytypes/product';
import { BASE_URL } from '../constants/constants';
import { getErrorMessage } from '../Utils/getErrorMessage';
import { authHeaders } from '../Utils/authStorage';


export function useProduct(id?: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    axios
      .get<Product | { data: Product }>(`${BASE_URL}/items/${id}`, { headers: authHeaders() })
      .then((res) => {
        if (ignore) return;
        const body = res.data;
        setProduct('data' in body ? body.data : body);
      })
      .catch((err) => !ignore && setError(getErrorMessage(err)))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, [id]);

  return { product, loading, error };
}