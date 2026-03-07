import React from 'react';
import './SearchBar.css';

function SearchBar({ onSearch, onTypeChange, onSort, types, selectedType, searchTerm, sortBy, showFavoritesOnly, onToggleFavorites }) {
  return (
    <div className="search-container">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search Pokémon by name or ID..."
          value={searchTerm}
          onChange={(e) => onSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="filter-sort-controls">
        <div className="filter-box">
          <label htmlFor="type-filter">Filter by Type:</label>
          <select
            id="type-filter"
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value)}
            className="type-select"
          >
            <option value="all">All Types</option>
            {types.map((type) => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="sort-box">
          <label htmlFor="sort-select">Sort By:</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => onSort(e.target.value)}
            className="sort-select"
          >
            <option value="id">ID (Default)</option>
            <option value="name">Name (A-Z)</option>
            <option value="attack">Attack (High to Low)</option>
            <option value="defense">Defense (High to Low)</option>
            <option value="hp">HP (High to Low)</option>
          </select>
        </div>

        <div className="filter-box">
          <label htmlFor="favorites-toggle">Favorites Only</label>
          <input
            id="favorites-toggle"
            type="checkbox"
            checked={showFavoritesOnly}
            onChange={(e) => onToggleFavorites(e.target.checked)}
          />
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
