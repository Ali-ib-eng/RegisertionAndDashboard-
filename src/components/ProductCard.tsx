import type { KeyboardEvent, MouseEvent } from 'react';
import SafeImage from './SafeImage';
import type { Product } from '../mytypes/product';

interface ProductCardProps {
  product: Product;
  onOpen: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function ProductCard({ product, onOpen, onEdit, onDelete }: ProductCardProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.target === e.currentTarget && e.key === 'Enter') onOpen(product.id);
  };
  const handleAction = (e: MouseEvent, action: (id: number) => void) => {
    e.stopPropagation();
    action(product.id);
  };

  return (
    <article
      className="product-card"
      tabIndex={0}
      onClick={() => onOpen(product.id)}
      onKeyDown={handleKeyDown}
    >
      <SafeImage src={product.image} alt={product.name} className="product-card__image" />

      <div className="product-card__overlay">
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__actions">
          <button
            type="button"
            className="product-card__btn product-card__btn--edit"
            onClick={(e) => handleAction(e, onEdit)}
          >
            Edit
          </button>
          <button
            type="button"
            className="product-card__btn product-card__btn--delete"
            onClick={(e) => handleAction(e, onDelete)}
          >
            delete
          </button>
        </div>
      </div>
    </article>
  );
}