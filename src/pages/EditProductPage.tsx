import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import PageHeader from '../components/PageHeader';
import ProductForm from '../components/ProductForm';
import { useProduct } from '../hooks/useProduct';
import type { ProductFormValues } from '../mytypes/product';
import { BASE_URL } from '../constants/constants';
import { getErrorMessage } from '../Utils/getErrorMessage';
import { buildProductFormData } from '../Utils/buildProductFormData';
import { authHeaders } from '../Utils/authStorage';
export default function EditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error: loadError } = useProduct(id);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (values: ProductFormValues) => {
    setSaving(true);
    setError('');
    try {
      const formData = buildProductFormData(values);
      formData.append('_method', 'PUT');

      await axios.post(`${BASE_URL}/items/${id}`, formData, { headers: authHeaders() });
      navigate('/products');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="inner-page inner-page--form">
      <PageHeader title="EDIT ITEM" backTo="/products" />

      {product ? (
        <ProductForm
          initialValues={{ name: product.name, price: product.price, image: product.image }}
          requireImage={false}
          onSubmit={handleSubmit}
          loading={saving}
          error={error}
        />
      ) : (
        <p className="product-details__message">
          {loading ? 'Loading product...' : loadError || 'Product not found'}
        </p>
      )}
    </section>
  );
}