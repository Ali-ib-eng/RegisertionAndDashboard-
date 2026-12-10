import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import AllProduct from '../components/AllProduct';
import Pagination from '../components/Pagination';
import ConfirmModal from '../components/ConfirmModal';
import { useProducts } from '../hooks/useProducts';
import { useDeleteProduct } from '../hooks/useDeleteProduct';

const PAGE_SIZE = 8;

export default function ProductsPage() {
  const navigate = useNavigate();
  const { products, setProducts, loading, error } = useProducts();
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const deletion = useDeleteProduct((id) =>
    setProducts((prev) => prev.filter((product) => product.id !== id)),
  );

  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase();
    return text ? products.filter((p) => p.name.toLowerCase().includes(text)) : products;
  }, [products, query]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(totalPages, 1));

  const visibleProducts = useMemo(
    () => filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [filtered, currentPage],
  );

  const handleSearch = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const message = loading
    ? 'Loading products...'
    : error || (filtered.length === 0 ? 'No products found' : '');

  return (
    <section className="products-page">
      <SearchBar value={query} onChange={handleSearch} />

      <div className="products-page__toolbar">
        <Link to="/products/add" className="add-button">
          ADD NEW PRODUCT
        </Link>
      </div>

      <AllProduct
        products={visibleProducts}
        message={message}
        onOpen={(id) => navigate(`/products/${id}`)}
        onEdit={(id) => navigate(`/products/${id}/edit`)}
        onDelete={deletion.request}
      />

      {totalPages > 0 && !message && (
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage} />
      )}

      <ConfirmModal
        show={deletion.isOpen}
        message="ARE YOU SURE YOU WANT TO DELETE THE PRODUCT?"
        loading={deletion.deleting}
        error={deletion.error}
        onConfirm={deletion.confirm}
        onCancel={deletion.cancel}
      />
    </section>
  );
}