import axios from 'axios';
import useAuthStore from '../store/authStore';

const instance = axios.create({
  baseURL: 'http://localhost:8080/api/v1',
});

instance.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  const tenantId = useAuthStore.getState().tenantId;
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  if (tenantId) {
    config.headers['X-Tenant-ID'] = tenantId;
  }
  
  return config;
});

export default instance;
