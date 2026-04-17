import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import { apiClient } from '../services/api';
import buzaLogo from '../images/Buza Logo.png';
import heroFood from '../images/Food.png';
import heroBurger from '../images/buger.png';
import heroUgali from '../images/ugali.png';
import hero1 from '../images/pngtree-3d-render-of-a-food-delivery-application-image_3792449.jpg';
import '../styles/AdminAuth.css';

function AdminLoginPage() {
  const adminBgImages = [heroFood, heroBurger, heroUgali, hero1];
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [bgImageIndex, setBgImageIndex] = useState(0);

  useEffect(() => {
    setBgImageIndex(Math.floor(Math.random() * adminBgImages.length));
    const timer = setInterval(() => {
      setBgImageIndex(i => (i + 1) % adminBgImages.length);
    }, 15000);
    return () => clearInterval(timer);
  }, [adminBgImages.length]);

  const [formData, setFormData] = useState({
    email: localStorage.getItem('admin_email') || '',
    phone_number: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const validateForm = () => {
    const { email, password, confirmPassword } = formData;

    if (!email && !formData.phone_number) {
      setError('Email or phone number is required');
      return false;
    }

    if (!password) {
      setError('Password is required');
      return false;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }

    if (!isLogin && password !== confirmPassword) {
      setError('Passwords do not match');
      return false;
    }

    return true;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);
      setError('');

      const response = await apiClient.post('/auth/admin/login', {
        email: formData.email || formData.phone_number,
        password: formData.password
      });

      if (response.data.success) {
        // Save token to localStorage
        localStorage.setItem('admin_token', response.data.token);
        localStorage.setItem('admin_user', JSON.stringify(response.data.user));

        if (rememberMe) {
          localStorage.setItem('admin_email', formData.email || formData.phone_number);
        } else {
          localStorage.removeItem('admin_email');
        }

        setSuccess('Login successful! Redirecting...');
        setTimeout(() => {
          navigate('/admin');
        }, 1000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);
      setError('');

      const response = await apiClient.post('/auth/admin/register', {
        email: formData.email,
        phone_number: formData.phone_number,
        password: formData.password
      });

      if (response.data.success) {
        setSuccess('Admin account created successfully! Logging you in...');
        setTimeout(() => {
          setIsLogin(true);
          setFormData(prev => ({ ...prev, password: '', confirmPassword: '' }));
        }, 1500);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
      console.error('Registration error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <HeaderMUI />

      <div className="admin-login-container">
        <div className="admin-login-wrapper">
          {/* Left Side - Branding */}
          <div 
            className="admin-login-illustration"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(26, 26, 46, 0.85) 0%, rgba(22, 33, 62, 0.85) 100%), url(${adminBgImages[bgImageIndex]})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            <div className="admin-illustration-content">
              <div className="admin-logo-section">
                <img src={buzaLogo} alt="BUZA Logo" className="admin-buza-logo" />
                <div className="admin-icon">🔐</div>
                <h1>BUZA Admin</h1>
                <p>Management Portal</p>
              </div>

              <div className="admin-features">
                <div className="admin-feature">
                  <div className="feature-icon">📊</div>
                  <div className="feature-text">
                    <h3>Real-time Analytics</h3>
                    <p>Monitor orders, revenue, and vendor performance</p>
                  </div>
                </div>

                <div className="admin-feature">
                  <div className="feature-icon">👥</div>
                  <div className="feature-text">
                    <h3>Vendor Management</h3>
                    <p>Control vendors, menu items, and promotions</p>
                  </div>
                </div>

                <div className="admin-feature">
                  <div className="feature-icon">📱</div>
                  <div className="feature-text">
                    <h3>Order Control</h3>
                    <p>Track, update, and manage all orders</p>
                  </div>
                </div>

                <div className="admin-feature">
                  <div className="feature-icon">🎨</div>
                  <div className="feature-text">
                    <h3>Content Editor</h3>
                    <p>Manage website content and media library</p>
                  </div>
                </div>
              </div>

              <div className="admin-security-note">
                <span className="lock-icon">🔒</span>
                <p>Secure admin access - Protected with encryption</p>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="admin-login-box">
            <div className="admin-form-container">
              <div className="admin-form-header">
                <h2>{isLogin ? 'Admin Login' : 'Create Admin Account'}</h2>
                <p>{isLogin ? 'Access your management dashboard' : 'Set up admin credentials'}</p>
              </div>

              {error && <div className="error-message">{error}</div>}
              {success && <div className="success-message">{success}</div>}

              <form className="admin-form" onSubmit={isLogin ? handleLogin : handleRegister}>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="admin@buza.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                {!isLogin && (
                  <div className="form-group">
                    <label>Phone Number (Optional)</label>
                    <div className="phone-input-wrapper">
                      <span className="phone-prefix">+</span>
                      <input
                        type="tel"
                        name="phone_number"
                        placeholder="255789123456"
                        value={formData.phone_number}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label>Password *</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <small>Minimum 6 characters</small>
                </div>

                {!isLogin && (
                  <div className="form-group">
                    <label>Confirm Password *</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                    />
                  </div>
                )}

                {isLogin && (
                  <div className="form-options">
                    <label className="remember-me">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                      <span>Remember me</span>
                    </label>
                    <a href="#forgot" className="forgot-link">Forgot password?</a>
                  </div>
                )}

                <button
                  type="submit"
                  className="submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner"></span>
                      {isLogin ? 'Logging in...' : 'Creating...'}
                    </>
                  ) : (
                    isLogin ? 'Login to Dashboard' : 'Create Admin Account'
                  )}
                </button>
              </form>

              <div className="admin-form-divider">
                <span>or</span>
              </div>

              <div className="admin-toggle">
                <p>
                  {isLogin ? "Don't have admin access? " : 'Already have admin account? '}
                  <button
                    type="button"
                    className="toggle-link"
                    onClick={() => {
                      setIsLogin(!isLogin);
                      setFormData(prev => ({
                        ...prev,
                        password: '',
                        confirmPassword: ''
                      }));
                      setError('');
                    }}
                  >
                    {isLogin ? 'Request Access' : 'Login'}
                  </button>
                </p>
              </div>

              <div className="admin-security-info">
                <span className="info-icon">ℹ️</span>
                <p>Admin access is restricted to authorized personnel only. Unauthorized access attempts are logged and monitored.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FooterMUI />
    </>
  );
}

export default AdminLoginPage;
