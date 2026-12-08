import { Link } from 'react-router-dom';
import { ChevronLeft } from 'react-bootstrap-icons';

export default function BackButton({ to }: { to: string }) {
  return (
    <Link to={to} className="back-button" aria-label="Go back">
      <ChevronLeft size={18} />
    </Link>
  );
}