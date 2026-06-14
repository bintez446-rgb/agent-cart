import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  timeout: 30000,
});

// Attach token from localStorage to requests
api.interceptors.request.use(cfg => {
  try {
    const token = localStorage.getItem('ac_token');
    if (token) cfg.headers = { ...(cfg.headers || {}), Authorization: `Bearer ${token}` };
  } catch (e) {}
  return cfg;
});

export default api;
