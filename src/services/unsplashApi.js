import axios from 'axios';
import { getPaginatedMockPhotos, searchMockPhotos } from './mockData';

const API_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

// Detect if we should run in local Demo/Mock mode
export const IS_DEMO_MODE = !API_KEY || API_KEY.trim() === '' || API_KEY === 'your_access_key_here';

const unsplash = axios.create({
  baseURL: 'https://api.unsplash.com',
});

// Add a request interceptor to attach the client_id if not in demo mode
unsplash.interceptors.request.use((config) => {
  if (!IS_DEMO_MODE) {
    config.headers.Authorization = `Client-ID ${API_KEY}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

/**
 * Fetch default editorial photos feed.
 * @param {number} page - Page number to fetch
 * @param {number} perPage - Number of photos per page
 * @returns {Promise<Array>} List of photos
 */
export const fetchPhotos = async (page = 1, perPage = 15) => {
  if (IS_DEMO_MODE) {
    // Return mock photos directly after a short artificial delay to simulate loading states
    await new Promise((resolve) => setTimeout(resolve, 600));
    return getPaginatedMockPhotos(page, perPage);
  }

  try {
    const response = await unsplash.get('/photos', {
      params: {
        page,
        per_page: perPage,
        order_by: 'latest',
      },
    });
    return response.data;
  } catch (error) {
    // If live API calls fail due to rate limits or invalid keys, gracefully fallback to mock data
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      console.warn(`Unsplash API returned status ${error.response.status}. Falling back to cached demo photos.`);
      await new Promise((resolve) => setTimeout(resolve, 400));
      return getPaginatedMockPhotos(page, perPage);
    }
    throw handleApiError(error);
  }
};

/**
 * Search photos by keyword.
 * @param {string} query - Search query
 * @param {number} page - Page number to fetch
 * @param {number} perPage - Number of photos per page
 * @returns {Promise<Object>} Object containing results, total, and total_pages
 */
export const searchPhotos = async (query, page = 1, perPage = 15) => {
  if (IS_DEMO_MODE) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return searchMockPhotos(query, page, perPage);
  }

  try {
    const response = await unsplash.get('/search/photos', {
      params: {
        query,
        page,
        per_page: perPage,
      },
    });
    return response.data;
  } catch (error) {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      console.warn(`Unsplash API returned status ${error.response.status}. Falling back to cached search results.`);
      await new Promise((resolve) => setTimeout(resolve, 400));
      return searchMockPhotos(query, page, perPage);
    }
    throw handleApiError(error);
  }
};

/**
 * Map API error responses to user-friendly messages.
 */
const handleApiError = (error) => {
  if (error.response) {
    const status = error.response.status;
    if (status === 401) {
      return new Error('Unauthorized Access. Your Unsplash API key seems invalid. Please check your .env file.');
    }
    if (status === 403) {
      return new Error('Rate Limit Exceeded. The free Unsplash API allows 50 requests per hour. Please try again later.');
    }
    if (status === 404) {
      return new Error('Requested resource not found.');
    }
    const errors = error.response.data?.errors;
    if (errors && errors.length > 0) {
      return new Error(errors.join(', '));
    }
  }
  return error;
};
