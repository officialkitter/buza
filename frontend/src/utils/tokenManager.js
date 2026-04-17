// JWT Token Management Utility
export const TokenManager = {
  // Store token in localStorage
  setToken: (token, expiresIn = 86400) => {
    const expirationTime = new Date().getTime() + expiresIn * 1000;
    localStorage.setItem('buza_token', token);
    localStorage.setItem('buza_token_expiry', expirationTime.toString());
  },

  // Retrieve token from localStorage
  getToken: () => {
    const token = localStorage.getItem('buza_token');
    const expiry = localStorage.getItem('buza_token_expiry');

    if (!token || !expiry) {
      return null;
    }

    // Check if token is expired
    if (new Date().getTime() > parseInt(expiry)) {
      TokenManager.clearToken();
      return null;
    }

    return token;
  },

  // Clear token from localStorage
  clearToken: () => {
    localStorage.removeItem('buza_token');
    localStorage.removeItem('buza_token_expiry');
  },

  // Check if token is valid
  isTokenValid: () => {
    return TokenManager.getToken() !== null;
  },

  // Decode token (simple JWT decode without verification)
  decodeToken: (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
          })
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  },

  // Get token expiry date
  getTokenExpiry: () => {
    const expiry = localStorage.getItem('buza_token_expiry');
    if (!expiry) return null;
    return new Date(parseInt(expiry));
  },

  // Refresh token (placeholder for actual refresh logic)
  refreshToken: async (refreshToken) => {
    try {
      const response = await fetch('/api/auth/refresh', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) throw new Error('Token refresh failed');

      const data = await response.json();
      TokenManager.setToken(data.token, data.expiresIn);
      return data.token;
    } catch (error) {
      console.error('Token refresh error:', error);
      TokenManager.clearToken();
      return null;
    }
  },
};

export default TokenManager;
