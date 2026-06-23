import React, { useEffect } from 'react';
import { FiHeart, FiDownload, FiX, FiExternalLink } from 'react-icons/fi';
import '../styles/ImageModal.css';

/**
 * ImageModal Component
 * @param {Object} photo - The Unsplash photo object to showcase
 * @param {Function} onClose - Callback to close the modal
 */
export default function ImageModal({ photo, onClose }) {
  if (!photo) return null;

  const {
    urls,
    user,
    likes,
    description,
    alt_description,
    links
  } = photo;

  const displayImage = urls?.regular || urls?.full;
  const downloadUrl = urls?.full ? `${urls.full}&dl=1` : links?.download;
  const descriptionText = description || alt_description || 'No description provided by the photographer.';
  const photographerName = user?.name || 'Anonymous';
  const photographerUsername = user?.username ? `@${user.username}` : '';
  const photographerAvatar = user?.profile_image?.medium;
  const unsplashProfile = user?.links?.html;

  // Handle ESC key and scroll locking
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    // Add event listener
    window.addEventListener('keydown', handleKeyDown);
    
    // Scroll Lock
    document.body.style.overflow = 'hidden';

    // Clean up
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  // Click on overlay background to close
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleBackdropClick} role="dialog" aria-modal="true" aria-labelledby="modal-author-name">
      <div className="modal-container">
        {/* Close Button */}
        <button 
          className="modal-close-btn" 
          onClick={onClose}
          aria-label="Close image preview"
        >
          <FiX size={20} />
        </button>

        {/* Left Side: Large Image */}
        <div className="modal-image-section">
          <img 
            src={displayImage} 
            alt={alt_description || description || 'Unsplash image review'} 
            className="modal-main-img"
          />
        </div>

        {/* Right Side: Information Sidebar */}
        <div className="modal-info-sidebar">
          <div className="sidebar-top">
            {/* Photographer Profile */}
            <div className="sidebar-photographer">
              {photographerAvatar && (
                <img 
                  src={photographerAvatar} 
                  alt={`${photographerName}'s avatar`} 
                  className="sidebar-avatar"
                />
              )}
              <div className="sidebar-author-info">
                {unsplashProfile ? (
                  <a 
                    href={`${unsplashProfile}?utm_source=AuraGallery&utm_medium=referral`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="sidebar-author-name"
                    id="modal-author-name"
                  >
                    {photographerName} <FiExternalLink size={12} style={{ display: 'inline', marginLeft: '2px' }} />
                  </a>
                ) : (
                  <span className="sidebar-author-name" id="modal-author-name">{photographerName}</span>
                )}
                <span className="sidebar-author-username">{photographerUsername}</span>
              </div>
            </div>

            {/* Likes */}
            <div className="sidebar-stats">
              <div className="sidebar-stat-badge likes" aria-label={`${likes} likes`}>
                <FiHeart className="stat-icon" />
                <span>{likes} Likes</span>
              </div>
            </div>

            {/* Description */}
            <div className="sidebar-description">
              <h3 className="description-title">Description</h3>
              <p className="description-text">"{descriptionText}"</p>
            </div>
          </div>

          {/* Download & Unsplash attribution */}
          <div className="sidebar-bottom">
            <a 
              href={downloadUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="modal-download-btn"
              title="Download image in full resolution"
              download
            >
              <FiDownload size={18} />
              Download High-Res
            </a>
            
            <p className="unsplash-attribution">
              Photos provided by <a href="https://unsplash.com/?utm_source=AuraGallery&utm_medium=referral" target="_blank" rel="noopener noreferrer" className="unsplash-link">Unsplash</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
