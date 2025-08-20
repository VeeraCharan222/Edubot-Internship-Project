import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api'; // change this to your backend base URL

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add interceptors if needed (e.g., auth tokens)
api.interceptors.request.use(
  (config) => {
    // Example: attach token if present
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
