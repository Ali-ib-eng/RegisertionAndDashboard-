import { useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ProductDetails from '../components/ProductDetails';
import { useProduct } from '../hooks/useProduct';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { product, loading, error } = useProduct(id);

  return (
    <section className="inner-page">
      <PageHeader title={product?.name ?? ''} backTo="/products" />

      {product ? (
        <ProductDetails product={product} />
      ) : (
        <p className="product-details__message">
          {loading ? 'Loading product...' : error || 'Product not found'}
        </p>
      )}
    </section>
  );
}