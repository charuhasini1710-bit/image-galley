import React, { useState } from 'react';
import { FiHeart, FiDownload } from 'react-icons/fi';
import '../styles/ImageCard.css';

/**
 * ImageCard Component
 * @param {Object} photo - The Unsplash photo object
 * @param {Function} onClick - Action when clicking the card to open preview
 */
export default function ImageCard({ photo, onClick }) {
  const [isLoaded, setIsLoaded] = useState(false);

  const {
    urls,
    user,
    likes,
    alt_description,
    description,
    links
  } = photo;

  const altText = alt_description || description || 'Unsplash photography';
  const photographerName = user?.name || 'Anonymous';
  const photographerAvatar = user?.profile_image?.medium;
  const downloadUrl = urls?.full ? `${urls.full}&dl=1` : links?.download;

  const handleDownloadClick = (e) => {
    e.stopPropagation(); // Avoid opening the details modal
  };

  return (
    <div className="image-card" onClick={onClick} role="button" tabIndex={0} onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        onClick();
      }
    }}>
      <div className="card-image-wrapper">
        <img
          src={urls?.small}
          alt={altText}
          className={`card-image ${isLoaded ? 'loaded' : ''}`}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
        />
        
        {/* Desktop Hover Overlay */}
        <div className="card-overlay">
          <div className="overlay-content">
            <div className="photographer-details">
              {photographerAvatar && (
                <img
                  src={photographerAvatar}
                  alt={`${photographerName}'s avatar`}
                  className="photographer-avatar"
                  loading="lazy"
                />
              )}
              <span className="photographer-name" title={photographerName}>
                {photographerName}
              </span>
            </div>

            <div className="overlay-actions-right card-overlay-actions">
              <span className="likes-badge" aria-label={`${likes} likes`}>
                <FiHeart className="likes-icon" />
                {likes}
              </span>
              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-download-btn"
                onClick={handleDownloadClick}
                title="Download full resolution image"
                aria-label="Download image"
              >
                <FiDownload size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Fallback footer for mobile touch screens */}
      <div className="card-fallback-footer">
        <div className="photographer-details">
          {photographerAvatar && (
            <img
              src={photographerAvatar}
              alt={`${photographerName}'s avatar`}
              className="photographer-avatar"
            />
          )}
          <span className="photographer-name" title={photographerName}>
            {photographerName}
          </span>
        </div>
        <div className="overlay-actions-right">
          <span className="likes-badge">
            <FiHeart className="likes-icon" />
            {likes}
          </span>
        </div>
      </div>
    </div>
  );
}
