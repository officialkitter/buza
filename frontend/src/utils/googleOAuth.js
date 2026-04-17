// Google OAuth Integration
export const GoogleOAuth = {
  // Initialize Google OAuth - requires Google API key in environment
  init: () => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  },

  // Initialize Google Sign-In button
  renderButton: (elementId, onSuccess, onError) => {
    if (!window.google) {
      console.error('Google OAuth library not loaded');
      return;
    }

    window.google.accounts.id.initialize({
      client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID',
      callback: onSuccess,
    });

    window.google.accounts.id.renderButton(
      document.getElementById(elementId),
      {
        theme: 'outline',
        size: 'large',
        width: '100%',
        locale: 'en_US',
      }
    );
  },

  // Handle Google Sign-In response
  handleCredentialResponse: async (response) => {
    try {
      const decoded = decodeJWT(response.credential);
      return {
        success: true,
        user: {
          id: decoded.sub,
          name: decoded.name,
          email: decoded.email,
          picture: decoded.picture,
          email_verified: decoded.email_verified,
        },
        token: response.credential,
      };
    } catch (error) {
      console.error('Error handling Google credential:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  },

  // Sign out from Google
  signOut: () => {
    if (window.google) {
      window.google.accounts.id.disableAutoSelect();
    }
  },

  // Send Google token to backend for verification
  verifyWithBackend: async (googleToken) => {
    try {
      const response = await fetch('/api/auth/google', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token: googleToken }),
      });

      if (!response.ok) {
        throw new Error('Backend verification failed');
      }

      const data = await response.json();
      return {
        success: true,
        user: data.user,
        token: data.token,
      };
    } catch (error) {
      console.error('Backend verification error:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  },
};

// Helper to decode JWT without verification (for the credential)
function decodeJWT(token) {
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
    throw new Error('Failed to decode JWT');
  }
}

export default GoogleOAuth;
