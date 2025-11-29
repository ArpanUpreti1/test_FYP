import axios from 'axios';

// Placeholder for the actual backend URL
const API_URL = 'https://api.gauhatt.com/v1';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401/403 errors centrally
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      // localStorage.removeItem('auth_token');
      // window.location.href = '/login'; // Or use a callback to redirect
    }
    return Promise.reject(error);
  }
);

export default api;
