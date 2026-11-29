import React,{ useState } from 'react';

export default function SearchBar({ onSearch, isLoading }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;
    onSearch(query);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search global city (e.g., Lusaka, Tokyo, London)..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="City name"
        disabled={isLoading}
      />
      <button type="submit" disabled={isLoading || !query.trim()}>
        {isLoading ? 'Scanning...' : 'Search'}
      </button>
    </form>
  );
}