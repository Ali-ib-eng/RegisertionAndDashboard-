import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import PageHeader from '../components/PageHeader';
import ProductForm from '../components/ProductForm';
import type { ProductFormValues } from '../mytypes/product';
import { buildProductFormData } from '../Utils/buildProductFormData';
import { authHeaders } from '../Utils/authStorage';
import { getErrorMessage } from '../Utils/getErrorMessage';
import { BASE_URL } from '../constants/constants';

export default function AddProductPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (values: ProductFormValues) => {
    setLoading(true);
    setError('');
    try {
      await axios.post(`${BASE_URL}/items`, buildProductFormData(values), {
        headers: authHeaders(),
      });
      navigate('/products');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="inner-page inner-page--form">
      <PageHeader title="ADD NEW ITEM" backTo="/products" />
      <ProductForm onSubmit={handleSubmit} loading={loading} error={error} />
    </section>
  );
}