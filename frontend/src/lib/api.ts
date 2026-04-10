import axios from 'axios';
import { getCookie } from 'cookies-next';

const getBaseURL = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  
  if (typeof window !== 'undefined') {
    const { hostname } = window.location;
    return `http://${hostname}:3333`;
  }
  
  return 'http://localhost:3333';
};

// Base axios instance for client-side
export const api = axios.create({
  baseURL: getBaseURL() + '/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Client-side interceptor
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = getCookie('token');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);
