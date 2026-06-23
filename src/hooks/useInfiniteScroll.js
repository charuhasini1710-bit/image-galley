import { useRef, useCallback } from 'react';

/**
 * Custom hook for infinite scrolling.
 * Uses Intersection Observer API to watch a reference element and trigger a callback.
 * 
 * @param {Function} callback - Function to run when intersecting the boundary.
 * @param {boolean} hasMore - Indicator if more pages are available to fetch.
 * @param {boolean} isLoading - Current fetching status to prevent multiple concurrent requests.
 * @returns {Function} callback ref to attach to the target element.
 */
export default function useInfiniteScroll(callback, hasMore, isLoading) {
  const observer = useRef(null);

  const lastElementRef = useCallback(
    (node) => {
      if (isLoading) return;
      
      // Disconnect the previous observer if any
      if (observer.current) {
        observer.current.disconnect();
      }

      // Create a new Intersection Observer
      observer.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && hasMore) {
            callback();
          }
        },
        {
          root: null, // Viewport
          rootMargin: '100px', // Trigger slightly before the item actually enters view for smoother infinite loading
          threshold: 0.1,
        }
      );

      // Start observing the node if it exists
      if (node) {
        observer.current.observe(node);
      }
    },
    [callback, hasMore, isLoading]
  );

  return lastElementRef;
}
