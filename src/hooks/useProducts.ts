import { useEffect, useState } from 'react';
import type { Product } from '../mytypes/product';
import { getProducts } from '../mytypes/products';
import { getErrorMessage } from '../Utils/getErrorMessage';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    getProducts()
      .then((data) => !ignore && setProducts(data))
      .catch((err) => !ignore && setError(getErrorMessage(err)))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, []);

  return { products, loading, error };
}