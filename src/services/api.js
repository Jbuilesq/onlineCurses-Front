import axios from 'axios';

const API_URL = 'http://localhost:5027/api/';  // Cambia el puerto si tu backend usa otro

const api = axios.create({
  baseURL: API_URL,
});

// Interceptar todas las peticiones para agregar el token JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptar errores 401 (token expirado o inválido)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

export default api;