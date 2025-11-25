import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 errors - token expired or invalid
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Optionally redirect to login
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Authentication
export const login = (email, password) => 
  api.post('/auth/login', { email, password });

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const getProfile = () => 
  api.get('/auth/profile');

export const updateProfile = (data) => 
  api.put('/auth/profile', data);

// Products
export const getProducts = (params = {}) => 
  api.get('/products', { params });

export const getProduct = (id) => 
  api.get(`/products/${id}`);

// Categories
export const getCategories = () => 
  api.get('/categories');

export const getCategory = (id) => 
  api.get(`/categories/${id}`);

// Orders
export const getOrders = () => 
  api.get('/orders');

export const getOrder = (id) => 
  api.get(`/orders/${id}`);

export const createOrder = (orderData) => 
  api.post('/orders', orderData);

// Cart (API-based)
export const getCart = () => 
  api.get('/cart');

export const addToCart = (productId, quantity = 1) => 
  api.post('/cart', { productId, quantity });

export const updateCartItem = (productId, quantity) => 
  api.put(`/cart/${productId}`, { quantity });

export const removeFromCart = (productId) => 
  api.delete(`/cart/${productId}`);

export default api;
