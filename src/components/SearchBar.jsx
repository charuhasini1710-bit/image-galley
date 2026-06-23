import React, { useState, useEffect, useRef } from 'react';
import { FiSearch, FiX, FiSun, FiMoon, FiClock, FiImage } from 'react-icons/fi';
import '../styles/SearchBar.css';

const POPULAR_TAGS = [
  'Nature',
  'Wallpapers',
  'Architecture',
  'Travel',
  'Technology',
  'Animals',
  'Minimalist',
  'Abstract'
];

/**
 * SearchBar Component
 */
export default function SearchBar({ value, onChange, theme, toggleTheme, onImmediateSearch }) {
  const [localInput, setLocalInput] = useState(value);
  const [showDropdown, setShowDropdown] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const wrapperRef = useRef(null);

  // Sync local input with external value (e.g. when selecting a suggestion)
  useEffect(() => {
    setLocalInput(value);
  }, [value]);

  // Load recent searches from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('auraGalleryRecentSearches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        setRecentSearches([]);
      }
    }
  }, []);

  // Handle click outside to close the suggestions dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleInputChange = (e) => {
    const newVal = e.target.value;
    setLocalInput(newVal);
    onChange(newVal);
  };

  const handleClear = () => {
    setLocalInput('');
    onChange('');
    if (onImmediateSearch) {
      onImmediateSearch('');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowDropdown(false);
    
    const trimmedInput = localInput.trim();
    if (trimmedInput) {
      saveRecentSearch(trimmedInput);
      if (onImmediateSearch) {
        onImmediateSearch(trimmedInput);
      }
    }
  };

  const saveRecentSearch = (term) => {
    let searches = [term, ...recentSearches.filter((item) => item.toLowerCase() !== term.toLowerCase())];
    searches = searches.slice(0, 5); // Limit to 5
    setRecentSearches(searches);
    localStorage.setItem('auraGalleryRecentSearches', JSON.stringify(searches));
  };

  const handleSelectSuggestion = (term) => {
    setLocalInput(term);
    onChange(term);
    saveRecentSearch(term);
    setShowDropdown(false);
    if (onImmediateSearch) {
      onImmediateSearch(term);
    }
  };

  const handleDeleteRecent = (e, termToDelete) => {
    e.stopPropagation(); // Prevent search trigger
    const updated = recentSearches.filter((item) => item !== termToDelete);
    setRecentSearches(updated);
    localStorage.setItem('auraGalleryRecentSearches', JSON.stringify(updated));
  };

  return (
    <header className="search-header glass">
      <div className="search-header-container">
        {/* Logo Section */}
        <div className="logo-section" onClick={() => handleSelectSuggestion('')} aria-label="AuraGallery Home">
          <FiImage size={28} className="logo-icon" />
          <span className="logo-text">AuraGallery</span>
        </div>

        {/* Search input and Suggestions */}
        <div className="search-bar-wrapper" ref={wrapperRef}>
          <form onSubmit={handleSearchSubmit}>
            <div className="search-input-container">
              <FiSearch size={18} className="search-icon-left" />
              <input
                type="text"
                className="search-input"
                placeholder="Search high-resolution photos..."
                value={localInput}
                onChange={handleInputChange}
                onFocus={() => setShowDropdown(true)}
                aria-label="Search photos"
              />
              {localInput && (
                <button
                  type="button"
                  className="clear-button"
                  onClick={handleClear}
                  aria-label="Clear search input"
                >
                  <FiX size={16} />
                </button>
              )}
            </div>
          </form>

          {/* Suggestions Dropdown */}
          {showDropdown && (
            <div className="suggestions-dropdown" role="listbox">
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div className="suggestions-section">
                  <div className="suggestions-title">Recent Searches</div>
                  <div className="recent-searches-list">
                    {recentSearches.map((term, index) => (
                      <div
                        key={index}
                        className="recent-item"
                        onClick={() => handleSelectSuggestion(term)}
                        role="option"
                        aria-selected="false"
                      >
                        <div className="recent-content">
                          <FiClock className="recent-clock-icon" size={14} />
                          <span>{term}</span>
                        </div>
                        <button
                          type="button"
                          className="delete-recent-btn"
                          onClick={(e) => handleDeleteRecent(e, term)}
                          aria-label={`Remove recent search for ${term}`}
                        >
                          <FiX size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Popular Categories */}
              <div className="suggestions-section">
                <div className="suggestions-title">Popular Categories</div>
                <div className="suggestions-tags">
                  {POPULAR_TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className="tag-item"
                      onClick={() => handleSelectSuggestion(tag)}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
