import { create } from 'zustand';

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  token: localStorage.getItem('token') || null,
  tenantId: localStorage.getItem('tenantId') || null,
  
  login: (authData) => {
    localStorage.setItem('token', authData.token);
    localStorage.setItem('tenantId', authData.tenantId);
    localStorage.setItem('user', JSON.stringify({ username: authData.username, role: authData.role }));
    
    set({
      user: { username: authData.username, role: authData.role },
      token: authData.token,
      tenantId: authData.tenantId
    });
  },
  
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('tenantId');
    localStorage.removeItem('user');
    set({ user: null, token: null, tenantId: null });
  }
}));

export default useAuthStore;
