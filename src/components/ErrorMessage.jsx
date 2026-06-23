import React from 'react';
import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';
import '../styles/ErrorMessage.css';

/**
 * ErrorMessage Component
 * @param {string} message - Error description to display
 * @param {Function} onRetry - Callback function to trigger when clicking retry button
 */
export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-container" role="alert">
      <div className="error-icon-wrapper">
        <FiAlertTriangle size={48} aria-hidden="true" />
      </div>
      <h2 className="error-title">Oops! Something went wrong</h2>
      <p className="error-message">
        {message || 'We encountered an error while fetching images. Please check your internet connection and try again.'}
      </p>
      {onRetry && (
        <button 
          className="retry-button" 
          onClick={onRetry}
          type="button"
        >
          <FiRefreshCw className="retry-icon" />
          Try Again
        </button>
      )}
    </div>
  );
}
