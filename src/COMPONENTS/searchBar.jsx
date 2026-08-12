function SearchBar({ searchTerm, onSearch }) {
  return (
    <div className="search-container">
      <div className="search-box">
        <span className="search-icon">⌕</span>

        <input
          type="text"
          placeholder="Search your notes..."
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
        />

        {searchTerm && (
          <button
            className="clear-search"
            onClick={() => onSearch('')}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;