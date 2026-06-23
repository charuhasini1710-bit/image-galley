import React from 'react';
import ImageCard from './ImageCard';
import '../styles/ImageGrid.css';

/**
 * ImageGrid Component
 * @param {Array} photos - List of photos fetched from Unsplash
 * @param {Function} onPhotoClick - Callback when card is selected
 */
export default function ImageGrid({ photos, onPhotoClick }) {
  if (!photos || photos.length === 0) return null;

  return (
    <div className="image-grid-container">
      <div className="masonry-grid">
        {photos.map((photo, index) => (
          <ImageCard
            key={`${photo.id}-${index}`} // Append index to guarantee uniqueness (useful when shifting/refreshing feeds)
            photo={photo}
            onClick={() => onPhotoClick(photo)}
          />
        ))}
      </div>
    </div>
  );
}
