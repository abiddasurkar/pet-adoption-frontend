import apiClient from './apiClient';
import { 
  API_ENDPOINTS, 
  STORAGE_KEYS,
  ERROR_MESSAGES 
} from './constants';

// Auth API Service
const authService = {
  // Signup user
  signup: async (email, password, name, phone, address) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.AUTH.SIGNUP, {
        email,
        password,
        name,
        phone,
        address,
      });
      return response.data;
    } catch (error) {
      throw new Error(ERROR_MESSAGES.SIGNUP_FAILED);
    }
  },

  // Login user
  login: async (email, password) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, {
        email,
        password,
      });
      return response.data;
    } catch (error) {
      throw new Error(ERROR_MESSAGES.LOGIN_FAILED);
    }
  },

  // Login or signup with Google ID token
  googleLogin: async (idToken) => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.AUTH.GOOGLE, {
        idToken,
      });
      return response.data;
    } catch (error) {
      throw new Error(error.message || ERROR_MESSAGES.LOGIN_FAILED);
    }
  },

  // Logout user
  logout: async () => {
    try {
      // await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      // Even if API call fails, clear local storage
      console.error('Logout API error:', error);
    } finally {
      // Always clear local storage
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      delete apiClient.defaults.headers.common['Authorization'];
    }
  },

  // Get user profile
  getProfile: async () => {
    try {
      const response = await apiClient.get(API_ENDPOINTS.AUTH.PROFILE);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch profile');
    }
  },

  // Refresh token
  refreshToken: async () => {
    try {
      const response = await apiClient.post(API_ENDPOINTS.AUTH.REFRESH_TOKEN);
      return response.data;
    } catch (error) {
      throw new Error('Failed to refresh token');
    }
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    return !!token;
  },

  // Get stored user data
  getStoredUser: () => {
    try {
      const userData = localStorage.getItem(STORAGE_KEYS.USER);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      return null;
    }
  },

  // Get stored token
  getStoredToken: () => {
    return localStorage.getItem(STORAGE_KEYS.TOKEN);
  },

  // Store auth data
  storeAuthData: (token, user) => {
    localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  },

  // Clear auth data
  clearAuthData: () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
    delete apiClient.defaults.headers.common['Authorization'];
  }
};

export default authService;