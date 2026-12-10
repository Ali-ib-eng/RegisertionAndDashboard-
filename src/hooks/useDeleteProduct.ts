import { useState } from 'react';
import axios from 'axios';
import { BASE_URL } from '../constants/constants';
import { getErrorMessage } from '../Utils/getErrorMessage';
import { authHeaders } from '../Utils/authStorage';

export function useDeleteProduct(onDeleted: (id: number) => void) {
  const [productId, setProductId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const request = (id: number) => {
    setError('');
    setProductId(id);
  };

  const cancel = () => {
    if (!deleting) setProductId(null);
  };

  const confirm = async () => {
    if (productId === null) return;

    setDeleting(true);
    setError('');
    try {
      await axios.delete(`${BASE_URL}/items/${productId}`, { headers: authHeaders() });
      onDeleted(productId);
      setProductId(null);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  return { isOpen: productId !== null, deleting, error, request, confirm, cancel };
}