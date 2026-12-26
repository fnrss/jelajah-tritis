const API_BASE = import.meta.env.VITE_API_URL || '/api';

export function getAuthToken() {
  return localStorage.getItem('tritis_admin_token');
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem('tritis_admin_token', token);
  } else {
    localStorage.removeItem('tritis_admin_token');
  }
}

export function resolveImageUrl(url) {
  if (!url) return '/images/hero-menoreh.jpg';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  if (url.startsWith('/uploads/')) {
    const origin = import.meta.env.VITE_API_ORIGIN || '';
    return `${origin}${url}`;
  }
  return url;
}

async function request(path, options = {}) {
  const token = getAuthToken();
  const isFormData = options.body instanceof FormData;

  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });
  } catch (err) {
    throw new Error('Tidak dapat terhubung ke server. Pastikan backend sedang berjalan.');
  }

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    const message = payload?.message || payload?.error || `Terjadi kesalahan (${response.status}).`;
    const error = new Error(message);
    error.status = response.status;
    error.details = payload?.errors || null;
    throw error;
  }

  return payload;
}

export const api = {
  // Public
  getSummary: () => request('/public/summary'),
  getProfile: () => request('/profile'),
  getContact: () => request('/contact'),

  // UMKM & Produk
  getUmkmList: (params = {}) => {
    const qs = new URLSearchParams();
    if (params.search) qs.set('search', params.search);
    if (params.category && params.category !== 'Semua') qs.set('category', params.category);
    if (params.featured) qs.set('featured', 'true');
    const query = qs.toString();
    return request(`/umkm${query ? `?${query}` : ''}`);
  },
  getUmkmById: (id) => request(`/umkm/${id}`),
  getProductById: (id) => request(`/products/${id}`),
  getProducts: (params = {}) => {
    const qs = new URLSearchParams();
    if (params.umkmId) qs.set('umkm_id', params.umkmId);
    if (params.search) qs.set('search', params.search);
    const query = qs.toString();
    return request(`/products${query ? `?${query}` : ''}`);
  },

  // Wisata
  getTourismList: (params = {}) => {
    const qs = new URLSearchParams();
    if (params.search) qs.set('search', params.search);
    if (params.category && params.category !== 'Semua') qs.set('category', params.category);
    if (params.featured) qs.set('featured', 'true');
    const query = qs.toString();
    return request(`/tourism${query ? `?${query}` : ''}`);
  },
  getTourismById: (id) => request(`/tourism/${id}`),

  // Budaya
  getCultureList: (params = {}) => {
    const qs = new URLSearchParams();
    if (params.search) qs.set('search', params.search);
    if (params.category && params.category !== 'Semua') qs.set('category', params.category);
    const query = qs.toString();
    return request(`/culture${query ? `?${query}` : ''}`);
  },
  getCultureById: (id) => request(`/culture/${id}`),

  // Galeri
  getGallery: (params = {}) => {
    const qs = new URLSearchParams();
    if (params.category && params.category !== 'Semua') qs.set('category', params.category);
    if (params.search) qs.set('search', params.search);
    const query = qs.toString();
    return request(`/gallery${query ? `?${query}` : ''}`);
  },

  // Pesan Kontak
  sendMessage: (data) => request('/messages', { method: 'POST', body: JSON.stringify(data) }),

  // Auth Admin
  login: (credentials) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  me: () => request('/auth/me'),

  // Admin Dashboard
  getAdminStats: () => request('/admin/stats'),
  getMessages: () => request('/messages'),
  deleteMessage: (id) => request(`/messages/${id}`, { method: 'DELETE' }),
  markMessageRead: (id) => request(`/messages/${id}/read`, { method: 'PATCH' }),

  // Upload
  uploadImage: (file, folder = 'general') => {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('folder', folder);
    return request('/upload', { method: 'POST', body: formData });
  },

  // Admin CRUD: UMKM
  createUmkm: (data) => request('/umkm', { method: 'POST', body: JSON.stringify(data) }),
  updateUmkm: (id, data) => request(`/umkm/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteUmkm: (id) => request(`/umkm/${id}`, { method: 'DELETE' }),

  // Admin CRUD: Produk UMKM
  createProduct: (data) => request('/products', { method: 'POST', body: JSON.stringify(data) }),
  updateProduct: (id, data) =>
    request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProduct: (id) => request(`/products/${id}`, { method: 'DELETE' }),

  // Admin CRUD: Wisata
  createTourism: (data) => request('/tourism', { method: 'POST', body: JSON.stringify(data) }),
  updateTourism: (id, data) =>
    request(`/tourism/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteTourism: (id) => request(`/tourism/${id}`, { method: 'DELETE' }),

  // Admin CRUD: Budaya
  createCulture: (data) => request('/culture', { method: 'POST', body: JSON.stringify(data) }),
  updateCulture: (id, data) =>
    request(`/culture/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCulture: (id) => request(`/culture/${id}`, { method: 'DELETE' }),

  // Admin CRUD: Galeri
  createGallery: (data) => request('/gallery', { method: 'POST', body: JSON.stringify(data) }),
  updateGallery: (id, data) =>
    request(`/gallery/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteGallery: (id) => request(`/gallery/${id}`, { method: 'DELETE' }),

  // Admin Update: Profil & Kontak
  updateProfile: (data) => request('/profile', { method: 'PUT', body: JSON.stringify(data) }),
  updateContact: (data) => request('/contact', { method: 'PUT', body: JSON.stringify(data) }),
};
