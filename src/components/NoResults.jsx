import React from 'react';
import { FiSearch } from 'react-icons/fi';
import '../styles/NoResults.css';

/**
 * NoResults Component
 * @param {string} query - The search term that yielded no results
 */
export default function NoResults({ query }) {
  return (
    <div className="no-results-container" role="status">
      <div className="no-results-icon-wrapper">
        <FiSearch size={40} aria-hidden="true" />
      </div>
      <h2 className="no-results-title">No Images Found</h2>
      <p className="no-results-text">
        We couldn't find any matching images for <strong style={{ color: 'var(--text-primary)' }}>"{query}"</strong>.
      </p>
      <p className="no-results-text">
        Check the spelling or try searching for something more general like <em>"nature"</em>, <em>"minimalist"</em>, or <em>"wallpapers"</em>.
      </p>
    </div>
  );
}
