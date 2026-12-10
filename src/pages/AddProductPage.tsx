import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import PageHeader from '../components/PageHeader';
import ProductForm from '../components/ProductForm';
import type { ProductFormValues } from '../mytypes/product';
import { authHeaders } from '../Utils/authStorage';
import { BASE_URL } from '../constants/constants';
import { getErrorMessage } from '../Utils/getErrorMessage';

export default function AddProductPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (values: ProductFormValues) => {
    setLoading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('name', values.name);
      formData.append('price', values.price);
      if (values.image) formData.append('image', values.image);

      await axios.post(`${BASE_URL}/items`, formData, { headers: authHeaders() });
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