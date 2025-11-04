import React, { useState } from 'react';

// Styles moved to index.css

function SearchBar({ onSearch }) {
  const [term, setTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!term) return;
    onSearch(term);
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <input
        type="text"
        className="search-input"
        placeholder="Search for images..."
        value={term}
        onChange={(e) => setTerm(e.target.value)}
      />
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="submit" className="search-button">
          Search
        </button>
        <button
          type="button"
          className="delete-btn"
          onClick={() => {
            setTerm('');
            if (onSearch) onSearch(''); // interpret empty as clear
          }}
          aria-label="Clear search"
          title="Clear search"
        >
          Clear
        </button>
      </div>
    </form>
  );
}

export default SearchBar;