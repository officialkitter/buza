import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const vendorAPI = {
  getAll: () => apiClient.get('/vendors'),
  getById: (id) => apiClient.get(`/vendors/${id}`),
  create: (data) => apiClient.post('/vendors', data),
  update: (id, data) => apiClient.put(`/vendors/${id}`, data),
  delete: (id) => apiClient.delete(`/vendors/${id}`)
};

export const menuAPI = {
  getAll: () => apiClient.get('/menu'),
  getByVendor: (vendorId) => apiClient.get(`/menu/vendor/${vendorId}`),
  create: (data) => apiClient.post('/menu', data),
  update: (id, data) => apiClient.put(`/menu/${id}`, data),
  delete: (id) => apiClient.delete(`/menu/${id}`)
};

export const orderAPI = {
  getAll: () => apiClient.get('/orders'),
  getById: (id) => apiClient.get(`/orders/${id}`),
  updateStatus: (id, status) => apiClient.put(`/orders/${id}/status`, { status }),
  updatePayment: (id, paymentData) => apiClient.put(`/orders/${id}/payment`, paymentData),
  getDailySummary: () => apiClient.get('/orders/summary/daily')
};

export { apiClient };
export default apiClient;
