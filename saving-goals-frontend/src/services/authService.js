import axiosInstance from '../api/axiosInstance';

export const authService = {
  login: async (credentials) => {
    // credentials = { email/username, password }
    const response = await axiosInstance.post('/auth/login', credentials);
    return response.data;
  },

  register: async (userData) => {
    // userData = { username, email, password }
    const response = await axiosInstance.post('/auth/register', userData);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};