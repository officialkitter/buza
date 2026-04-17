import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiClient } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Initialize auth from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
      fetchUserProfile(storedToken);
    } else {
      setLoading(false);
    }
  }, []);

  // Fetch user profile with token
  const fetchUserProfile = async (authToken) => {
    try {
      const response = await apiClient.get('/auth/profile', {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });

      if (response.data.success) {
        setUser(response.data.data);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      localStorage.removeItem('token');
      setToken(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  // Register user
  const register = async (phone_number, password, first_name, last_name, email, location) => {
    try {
      const response = await apiClient.post('/auth/register', {
        phone_number,
        password,
        first_name,
        last_name,
        email,
        location
      });

      if (response.data.success) {
        const authToken = response.data.token;
        setToken(authToken);
        setUser(response.data.data);
        setIsAuthenticated(true);
        localStorage.setItem('token', authToken);
        return response.data;
      }
    } catch (error) {
      throw error;
    }
  };

  // Login user
  const login = async (phone_number, password) => {
    try {
      const response = await apiClient.post('/auth/login', {
        phone_number,
        password
      });

      if (response.data.success) {
        const authToken = response.data.token;
        setToken(authToken);
        setUser(response.data.data);
        setIsAuthenticated(true);
        localStorage.setItem('token', authToken);
        return response.data;
      }
    } catch (error) {
      throw error;
    }
  };

  // Logout user
  const logout = () => {
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    localStorage.removeItem('token');
  };

  // Update profile
  const updateProfile = async (updates) => {
    try {
      const response = await apiClient.put('/auth/profile', updates, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.data.success) {
        setUser(response.data.data);
        return response.data;
      }
    } catch (error) {
      throw error;
    }
  };

  // Google OAuth login
  const googleLogin = async (googleToken) => {
    try {
      const response = await apiClient.post('/auth/google', {
        token: googleToken
      });

      if (response.data.success) {
        const authToken = response.data.token;
        setToken(authToken);
        setUser(response.data.data);
        setIsAuthenticated(true);
        localStorage.setItem('token', authToken);
        return response.data;
      }
    } catch (error) {
      throw error;
    }
  };

  // Request password reset
  const requestPasswordReset = async (email) => {
    try {
      const response = await apiClient.post('/auth/request-password-reset', {
        email
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  // Reset password
  const resetPassword = async (token, newPassword) => {
    try {
      const response = await apiClient.post('/auth/reset-password', {
        token,
        newPassword
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const value = {
    user,
    token,
    loading,
    isAuthenticated,
    register,
    login,
    logout,
    updateProfile,
    googleLogin,
    requestPasswordReset,
    resetPassword
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
