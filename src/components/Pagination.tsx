import { ChevronLeft, ChevronRight } from 'react-bootstrap-icons';
import { getPageItems } from '../Utils/pagination';


interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  return (
    <nav className="pagination-bar" aria-label="Products pages">
      <button
        type="button"
        className="pagination-bar__btn"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
      >
        <ChevronLeft />
      </button>

      {getPageItems(currentPage, totalPages).map((item) =>
        typeof item === 'number' ? (
          <button
            key={item}
            type="button"
            className={`pagination-bar__btn ${item === currentPage ? 'is-active' : ''}`}
            aria-current={item === currentPage ? 'page' : undefined}
            onClick={() => onPageChange(item)}
          >
            {item}
          </button>
        ) : (
          <span key={item} className="pagination-bar__dots">
            ...
          </span>
        ),
      )}

      <button
        type="button"
        className="pagination-bar__btn"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
      >
        <ChevronRight />
      </button>
    </nav>
  );
}