import { useState } from "react";

const CATEGORIES = ["Hardware", "Machinery", "Electrical", "Packaging", "Safety"];

export default function SearchForm({ onSearch, loading }) {
  const [q, setQ]               = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ q, category, minPrice, maxPrice });
  };

  return (
    <form className="search-panel" onSubmit={handleSubmit}>
      <div className="search-panel__label">// Search Filters</div>
      <div className="search-grid">
        <div className="field">
          <label htmlFor="q">Product Name</label>
          <input
            id="q"
            type="text"
            placeholder="e.g. bolt, motor, glove…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="minPrice">Min Price ($)</label>
          <input
            id="minPrice"
            type="number"
            placeholder="0.00"
            min="0"
            step="0.01"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="maxPrice">Max Price ($)</label>
          <input
            id="maxPrice"
            type="number"
            placeholder="999.00"
            min="0"
            step="0.01"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="btn-search"
          disabled={loading}
        >
          {loading ? "Searching…" : "Search →"}
        </button>
      </div>
    </form>
  );
}
