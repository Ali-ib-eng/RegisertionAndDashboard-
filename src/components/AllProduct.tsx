import type { Product } from '../mytypes/product';
import ProductCard from './ProductCard';


interface ProductGridProps {
  products: Product[];
  message?: string;
  onOpen: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function ProductGrid({ products, message, ...handlers }: ProductGridProps) {
  return (
    <section className="product-grid">
      {message ? (
        <p className="product-grid__message">{message}</p>
      ) : (
        products.map((product) => <ProductCard key={product.id} product={product} {...handlers} />)
      )}
    </section>
  );
}