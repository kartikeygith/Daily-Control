'use client';

import { useState } from 'react';
import { CATEGORIES } from '@/lib/constants';

export default function Navbar({ scrolled, category, onCategoryChange, onSearch, theme, onToggleTheme, onPremiumClick }) {
  const [searchValue, setSearchValue] = useState('');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    onSearch(value);
  };

  return (
    <nav className={`glass-nav${scrolled ? ' scrolled' : ''}`} id="glass-nav">
      <div className="nav-wrap">
        <div className="nav-logo">
          <div className="nav-logo-dot" aria-hidden="true" />
          Daily <span>Control</span>
        </div>

        <div className="nav-cats" role="tablist" aria-label="News categories">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              type="button"
              role="tab"
              aria-selected={category === c.key}
              className={`nav-cat${category === c.key ? ' active' : ''}`}
              onClick={() => onCategoryChange(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <div className="search-wrap">
            <span className="search-icon" aria-hidden="true">⌕</span>
            <label htmlFor="searchInput" className="sr-only">
              Search articles
            </label>
            <input
              type="text"
              id="searchInput"
              placeholder="Search..."
              value={searchValue}
              onChange={handleSearchChange}
            />
          </div>
          <button
            type="button"
            className="nav-btn-glass"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? '☾' : '☀'}
          </button>
          <button type="button" className="premium-btn" onClick={onPremiumClick}>
            ⭐ Premium
          </button>
        </div>
      </div>
    </nav>
  );
}
