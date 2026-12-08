import { Search } from 'react-bootstrap-icons';
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}
export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search product by name',
}: SearchBarProps) {
  return (
    <div className="search-bar">
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="search-bar__input"
      />
      <Search className="search-bar__icon" />
    </div>
  );
}