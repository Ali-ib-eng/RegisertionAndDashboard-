import type { Product } from '../mytypes/product';
import { formatDate } from '../Utils/formatDate';
import DetailItem from './DetailItem';
import SafeImage from './SafeImage';


interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  return (
    <div className="product-details">
      <div className="product-details__image">
        <SafeImage src={product.image} alt={product.name} />
      </div>

      <div className="product-details__row">
        <DetailItem label="Price:" value={`${product.price}$`} />
        <DetailItem label="Added At:" value={formatDate(product.created_at)} />
      </div>

      <div className="product-details__row product-details__row--center">
        <DetailItem label="Updated At:" value={formatDate(product.updated_at)} />
      </div>
    </div>
  );
}