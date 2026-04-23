import axios from 'axios';
import { getCookie } from 'cookies-next';

const getBaseURL = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  
  if (typeof window !== 'undefined') {
    const { hostname } = window.location;
    
    // Se o usuário está no PC (localhost), usamos 127.0.0.1 para evitar problemas de rede/firewall
    // Se está no celular (IP), usamos o IP do hostname atual
    const isLocal = hostname === 'localhost' || hostname === '127.0.0.1';
    const host = isLocal ? '127.0.0.1' : hostname;
    
    return `http://${host}:3333`;
  }
  
  return 'http://127.0.0.1:3333';
};

export const api = axios.create({
  baseURL: getBaseURL() + '/api/v1/',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = getCookie('token');
      if (token) {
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
      if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);
