import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:3000'
});

export const fetchProducts = () => API.get('/products');

export const createProduct = (product) =>
  API.post('/products', product);

export const deleteProduct = (id) =>
  API.delete(`/products/${id}`);
