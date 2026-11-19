/**
 * Core API Client for Beyond Labels
 */
const BASE_URL = import.meta.env.VITE_API_URL || '';

export async function fetchApi(endpoint, options = {}) {
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
    credentials: 'include',
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.error?.message || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.code = data?.error?.code;
    error.details = data?.error?.details;
    throw error;
  }

  return data;
}

export const api = {
  getHealth: () => fetchApi('/api/health'),
  getApiInfo: () => fetchApi('/api'),

  // Spaces
  getSpaces: () => fetchApi('/api/spaces'),
  getSpaceBySlug: (slug) => fetchApi(`/api/spaces/${slug}`),

  // Categories
  getCategories: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchApi(`/api/categories${query ? `?${query}` : ''}`);
  },

  // Articles & Guides
  getArticles: (params = {}) => {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([_, v]) => v !== undefined && v !== '' && v !== null)
    );
    const query = new URLSearchParams(cleanParams).toString();
    return fetchApi(`/api/articles${query ? `?${query}` : ''}`);
  },
  getFeaturedArticles: () => fetchApi('/api/articles/featured'),
  getArticleBySlug: (slug) => fetchApi(`/api/articles/${slug}`),
};

export default api;
