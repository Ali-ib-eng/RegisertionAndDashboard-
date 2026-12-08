import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../components/BackButton';
import ProductForm from '../components/ProductForm';
import type { ProductFormValues } from '../mytypes/product';
import { addProduct } from '../mytypes/products';
import { getErrorMessage } from '../Utils/getErrorMessage';


export default function AddProductPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (values: ProductFormValues) => {
    setLoading(true);
    setError('');
    try {
      await addProduct(values);
      navigate('/products');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="form-page">
      <BackButton to="/products" />
      <h1 className="form-page__title">ADD NEW ITEM</h1>
      <ProductForm onSubmit={handleSubmit} loading={loading} error={error} />
    </section>
  );
}