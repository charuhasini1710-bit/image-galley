import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import ImageGrid from '../components/ImageGrid';
import ImageModal from '../components/ImageModal';
import { SkeletonGrid, Spinner } from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import NoResults from '../components/NoResults';
import useDebounce from '../hooks/useDebounce';
import useInfiniteScroll from '../hooks/useInfiniteScroll';
import { fetchPhotos, searchPhotos, IS_DEMO_MODE } from '../services/unsplashApi';
import { FiArrowUp } from 'react-icons/fi';
import '../styles/Gallery.css';

/**
 * Gallery Main Page Controller
 */
export default function Gallery() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [retryTrigger, setRetryTrigger] = useState(0);

  // Initialize theme state from localStorage, default to dark
  const [theme, setTheme] = useState(() => localStorage.getItem('auraGalleryTheme') || 'dark');

  // Debounce user typing inputs (500ms delay)
  const debouncedQuery = useDebounce(searchQuery, 500);

  // Apply theme class to body and persist state
  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
    localStorage.setItem('auraGalleryTheme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Sync activeQuery when debouncedQuery changes
  useEffect(() => {
    setActiveQuery(debouncedQuery);
  }, [debouncedQuery]);

  // Reset photos and page when active query changes, and scroll to top
  useEffect(() => {
    setPage(1);
    window.scrollTo({ top: 0 });
  }, [activeQuery]);

  // Main data fetching controller
  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      // Set appropriate loading states
      if (page === 1) {
        setIsLoading(true);
      } else {
        setIsFetchingMore(true);
      }
      setError(null);

      try {
        let results = [];
        let moreAvailable = true;

        if (activeQuery.trim() !== '') {
          // Fetch from search API
          const data = await searchPhotos(activeQuery, page, 15);
          if (isMounted) {
            results = data.results;
            moreAvailable = page < data.total_pages;
          }
        } else {
          // Fetch from editorial feed
          const data = await fetchPhotos(page, 15);
          if (isMounted) {
            results = data;
            moreAvailable = data.length >= 15;
          }
        }

        if (isMounted) {
          setPhotos((prev) => (page === 1 ? results : [...prev, ...results]));
          setHasMore(moreAvailable);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to fetch photos. Please try again.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
          setIsFetchingMore(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, [activeQuery, page, retryTrigger]);

  // Trigger next page pagination
  const handleLoadMore = () => {
    setPage((prevPage) => prevPage + 1);
  };

  // Bind infinite scroll boundary ref
  const infiniteScrollRef = useInfiniteScroll(
    handleLoadMore,
    hasMore && !isLoading && !error,
    isLoading || isFetchingMore
  );

  // Monitor scroll for back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Triggers immediate searches bypassing debounce (e.g. clicking suggestions or submitting search)
  const handleImmediateSearch = (term) => {
    setSearchQuery(term);
    setActiveQuery(term);
  };

  const handleRetry = () => {
    setRetryTrigger((prev) => prev + 1);
  };

  return (
    <div className="gallery-page">
      {/* Header and Search Area */}
      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        theme={theme}
        toggleTheme={toggleTheme}
        onImmediateSearch={handleImmediateSearch}
      />

      {/* Main Content Area */}
      <main className="gallery-content page-entrance" id="main-content">
        {isLoading && page === 1 ? (
          <div className="image-grid-container">
            <SkeletonGrid count={12} />
          </div>
        ) : error ? (
          <ErrorMessage message={error} onRetry={handleRetry} />
        ) : photos.length === 0 ? (
          <NoResults query={activeQuery} />
        ) : (
          <>
            {/* Gallery Grid */}
            <ImageGrid photos={photos} onPhotoClick={setSelectedPhoto} />

            {/* Pagination Loading indicator */}
            {isFetchingMore && <Spinner />}

            {/* Hidden Intersection Observer Element */}
            {hasMore && !isFetchingMore && (
              <div
                ref={infiniteScrollRef}
                className="scroll-trigger"
                aria-hidden="true"
              />
            )}
          </>
        )}
      </main>

      {/* Back to top scroll button */}
      <button
        onClick={handleScrollToTop}
        className={`scroll-to-top-btn ${showScrollTop ? 'visible' : ''}`}
        aria-label="Scroll back to top of the page"
        type="button"
      >
        <FiArrowUp size={20} />
      </button>

      {/* Footer */}
      <footer className="gallery-footer" role="contentinfo">
        <div className="footer-content">
          <p className="footer-text">
            <span className="footer-brand">AuraGallery</span> &copy; {new Date().getFullYear()} - Handcrafted for Portfolio Showcases
          </p>
          <div className="footer-links">
            <a
              href="https://unsplash.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link-item"
            >
              Powered by Unsplash API
            </a>
            <span style={{ color: 'var(--border-color)' }}>&bull;</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link-item"
            >
              GitHub Source
            </a>
          </div>
        </div>
      </footer>

      {/* Photo Preview Fullscreen Modal */}
      {selectedPhoto && (
        <ImageModal
          photo={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
        />
      )}
    </div>
  );
}
