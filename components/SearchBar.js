export default function SearchBar({ value, onChange, placeholder = "Search meals..." }) {
  return (
    <input
      className="search"
      type="search"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Search meals"
    />
  );
}
