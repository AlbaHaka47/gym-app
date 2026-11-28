import '../assets/SearchBar.css';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}


function SearchBar({ value, onChange, placeholder = "Buscar ejercicio..." }: SearchBarProps) {
  return (
    <div className="search-bar">
      <i className="pi pi-search" aria-hidden="true"></i>
      <input
        type="search"
        placeholder={placeholder}
        aria-label={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;