import React from 'react';
import '../styles/Loader.css';

/**
 * Skeleton Loader Card Component
 */
export const SkeletonCard = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image skeleton" />
      <div className="skeleton-footer">
        <div className="skeleton-avatar skeleton" />
        <div className="skeleton-info">
          <div className="skeleton-line skeleton" />
          <div className="skeleton-line short skeleton" />
        </div>
        <div className="skeleton-button skeleton" />
      </div>
    </div>
  );
};

/**
 * Grid layout populated with multiple Skeleton Cards
 */
export const SkeletonGrid = ({ count = 8 }) => {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
};

/**
 * Spinner Component for Page Pagination
 */
export const Spinner = () => {
  return (
    <div className="spinner-container" aria-label="Loading more images">
      <div className="spinner" />
    </div>
  );
};
