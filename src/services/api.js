import axios from 'axios';

// Create a single axios instance pointing to your backend
const API = axios.create({
  baseURL: 'http://localhost:3000/api', // backend URL + /api prefix
});

// Attach token from localStorage to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers['x-auth-token'] = token;
  }
  return config;
});

// Product APIs
export const fetchProducts = (page = 1, limit = 100) => API.get('/products', { params: { page, limit } });
export const createProduct = (product) => API.post('/products', product);
export const deleteProduct = (id) => API.delete(`/products/${id}`);

// Auth APIs
export const registerUser = (userData) => API.post('/auth/register', userData);
export const loginUser = (userData) => API.post('/auth/login', userData);

export default API;
