import axios from 'axios';

const BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: BASE_URL,
});

// TOKEN (si usas auth)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* =========================
   AUTH
========================= */
export const loginUser = async (data) =>
  (await api.post('/auth/login', data)).data;

/* =========================
   PRODUCTOS
========================= */
export const getProductos = async () =>
  (await api.get('/productos')).data;

export const crearProducto = async (data) =>
  (await api.post('/productos', data)).data;

export const editarProducto = async (id, data) =>
  (await api.put(`/productos/${id}`, data)).data;

export const eliminarProducto = async (id) =>
  (await api.delete(`/productos/${id}`)).data;

/* =========================
   CHAT (OLLAMA)
========================= */
export const enviarMensajeChat = async (mensaje) =>
  (await api.post('/chat', { mensaje })).data;

export const getSucursales = async () =>
  (await api.get('/sucursales')).data;

export const crearSucursal = async (data) =>
  (await api.post('/sucursales', data)).data;

export default api;