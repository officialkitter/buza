// Authentication Configuration and Constants

export const AUTH_CONFIG = {
  // JWT Configuration
  JWT: {
    STORAGE_KEY: 'buza_token',
    EXPIRY_STORAGE_KEY: 'buza_token_expiry',
    DEFAULT_EXPIRY_SECONDS: 86400, // 24 hours
  },

  // Google OAuth Configuration
  GOOGLE: {
    CLIENT_ID: process.env.REACT_APP_GOOGLE_CLIENT_ID || '',
    SCOPES: ['profile', 'email'],
    DISCOVERY_DOCS: [
      'https://www.googleapis.com/discovery/v1/apis/drive/v3/rest',
    ],
  },

  // Auth Endpoints
  ENDPOINTS: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    PROFILE: '/api/auth/profile',
    REFRESH: '/api/auth/refresh',
    GOOGLE: '/api/auth/google',
    PASSWORD_RESET_REQUEST: '/api/auth/request-password-reset',
    PASSWORD_RESET: '/api/auth/reset-password',
  },

  // Error Messages
  ERRORS: {
    INVALID_CREDENTIALS: 'Invalid phone number or password',
    USER_EXISTS: 'User already exists',
    USER_NOT_FOUND: 'User not found',
    TOKEN_EXPIRED: 'Session expired. Please login again.',
    INVALID_TOKEN: 'Invalid token',
    GOOGLE_AUTH_FAILED: 'Google authentication failed',
    NETWORK_ERROR: 'Network error. Please try again.',
  },

  // Success Messages
  SUCCESS: {
    LOGIN: 'Login successful',
    REGISTER: 'Registration successful. You can now login.',
    LOGOUT: 'Logout successful',
    PROFILE_UPDATED: 'Profile updated successfully',
    PASSWORD_RESET_SENT: 'Password reset link sent to your email',
    PASSWORD_RESET: 'Password reset successfully',
  },
};

// Authentication Helper Functions
export const AuthHelper = {
  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem(AUTH_CONFIG.JWT.STORAGE_KEY);
    const expiry = localStorage.getItem(AUTH_CONFIG.JWT.EXPIRY_STORAGE_KEY);

    if (!token || !expiry) {
      return false;
    }

    if (new Date().getTime() > parseInt(expiry)) {
      AuthHelper.clearAuth();
      return false;
    }

    return true;
  },

  // Get stored token
  getToken: () => {
    if (AuthHelper.isAuthenticated()) {
      return localStorage.getItem(AUTH_CONFIG.JWT.STORAGE_KEY);
    }
    return null;
  },

  // Set token and expiry
  setToken: (token, expiresIn = AUTH_CONFIG.JWT.DEFAULT_EXPIRY_SECONDS) => {
    const expiryTime = new Date().getTime() + expiresIn * 1000;
    localStorage.setItem(AUTH_CONFIG.JWT.STORAGE_KEY, token);
    localStorage.setItem(AUTH_CONFIG.JWT.EXPIRY_STORAGE_KEY, expiryTime.toString());
  },

  // Clear authentication
  clearAuth: () => {
    localStorage.removeItem(AUTH_CONFIG.JWT.STORAGE_KEY);
    localStorage.removeItem(AUTH_CONFIG.JWT.EXPIRY_STORAGE_KEY);
  },

  // Decode JWT payload (without verification)
  decodeToken: (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  },

  // Get token expiry time
  getTokenExpiry: () => {
    const expiry = localStorage.getItem(AUTH_CONFIG.JWT.EXPIRY_STORAGE_KEY);
    if (!expiry) return null;
    return new Date(parseInt(expiry));
  },

  // Check if token is about to expire (within 5 minutes)
  isTokenExpiring: () => {
    const expiry = AuthHelper.getTokenExpiry();
    if (!expiry) return false;
    const timeUntilExpiry = expiry.getTime() - new Date().getTime();
    return timeUntilExpiry < 5 * 60 * 1000; // 5 minutes
  },

  // Validate email format
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Validate password strength
  isStrongPassword: (password) => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
  },

  // Validate phone number format
  isValidPhone: (phone) => {
    const phoneRegex = /^[0-9]{10,15}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
  },

  // Get password strength indicator
  getPasswordStrength: (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/)) strength++;
    if (password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[@$!%*?&]/)) strength++;

    const strengths = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
    return strengths[strength] || 'Very Weak';
  },
};

export default AUTH_CONFIG;
