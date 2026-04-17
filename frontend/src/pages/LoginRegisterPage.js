import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import { useAuth } from '../context/AuthContext';
import buzaLogo from '../images/Buza Logo.png';
import heroFood from '../images/Food.png';
import heroBurger from '../images/buger.png';
import heroUgali from '../images/ugali.png';
import '../styles/Auth.css';

function LoginRegisterPage() {
  const authBgImages = [heroFood, heroBurger, heroUgali];
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [bgImageIndex, setBgImageIndex] = useState(0);

  useEffect(() => {
    setBgImageIndex(Math.floor(Math.random() * authBgImages.length));
    const timer = setInterval(() => {
      setBgImageIndex(i => (i + 1) % authBgImages.length);
    }, 15000);
    return () => clearInterval(timer);
  }, [authBgImages.length]);

  const [formData, setFormData] = useState({
    phone_number: '',
    password: '',
    confirmPassword: '',
    first_name: '',
    last_name: '',
    email: '',
    location: ''
  });

  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const validatePhone = (phone) => {
    // Simple phone validation - at least 10 digits
    return /^\d{10,}$/.test(phone.replace(/\D/g, ''));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (isLogin) {
        // Login validation
        if (!formData.phone_number || !formData.password) {
          setError('Phone number and password are required');
          setLoading(false);
          return;
        }

        await login(formData.phone_number, formData.password);
        setSuccess('Login successful! Redirecting...');
        setTimeout(() => navigate('/account'), 1500);
      } else {
        // Register validation
        if (!formData.phone_number || !formData.password || !formData.first_name) {
          setError('Phone number, password, and first name are required');
          setLoading(false);
          return;
        }

        if (!validatePhone(formData.phone_number)) {
          setError('Please enter a valid phone number (10+ digits)');
          setLoading(false);
          return;
        }

        if (formData.password.length < 6) {
          setError('Password must be at least 6 characters');
          setLoading(false);
          return;
        }

        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          setLoading(false);
          return;
        }

        await register(
          formData.phone_number,
          formData.password,
          formData.first_name,
          formData.last_name,
          formData.email,
          formData.location
        );
        setSuccess('Account created successfully! Redirecting...');
        setTimeout(() => navigate('/account'), 1500);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <HeaderMUI />
      
      <div className="auth-container">
        <div className="auth-wrapper">
          <div 
            className="auth-illustration"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(255, 107, 53, 0.85) 0%, rgba(255, 87, 34, 0.85) 100%), url(${authBgImages[bgImageIndex]})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            <div className="illustration-content">
              <img src={buzaLogo} alt="BUZA Logo" className="auth-logo" />
              <div className="illustration-icon">🍽️</div>
              <h2>{isLogin ? 'Welcome Back!' : 'Join BUZA'}</h2>
              <p>{isLogin ? 'Order delicious meals from your favorite campus vendors' : 'Get fast delivery of freshly prepared meals to your doorstep'}</p>
              <div className="feature-list">
                <div className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span>Fast & Free Delivery</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span>Affordable Prices</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span>Multiple Vendors</span>
                </div>
              </div>
            </div>
          </div>

          <div className="auth-box">
            <div className="auth-header">
              <h1>{isLogin ? 'Login to Your Account' : 'Create Your Account'}</h1>
              <p>{isLogin ? 'Order your favorite meals in minutes' : 'Join thousands of satisfied BUZA customers'}</p>
            </div>

            {error && <div className="alert alert-error">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <div className="input-wrapper">
                  <span className="input-prefix">+</span>
                  <input
                    id="phone"
                    type="tel"
                    name="phone_number"
                    value={formData.phone_number}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="255789123456"
                    className={focusedField === 'phone' ? 'focused' : ''}
                    required
                  />
                </div>
              </div>

              {!isLogin && (
                <>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="firstName">First Name</label>
                      <input
                        id="firstName"
                        type="text"
                        name="first_name"
                        value={formData.first_name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('firstName')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="John"
                        className={focusedField === 'firstName' ? 'focused' : ''}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="lastName">Last Name</label>
                      <input
                        id="lastName"
                        type="text"
                        name="last_name"
                        value={formData.last_name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('lastName')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Doe"
                        className={focusedField === 'lastName' ? 'focused' : ''}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="john@example.com"
                      className={focusedField === 'email' ? 'focused' : ''}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="location">Campus Location</label>
                    <input
                      id="location"
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('location')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="e.g., Main Hostel A, Room 201"
                      className={focusedField === 'location' ? 'focused' : ''}
                    />
                  </div>
                </>
              )}

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="At least 6 characters"
                  className={focusedField === 'password' ? 'focused' : ''}
                  required
                />
              </div>

              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <input
                    id="confirmPassword"
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('confirmPassword')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Confirm your password"
                    className={focusedField === 'confirmPassword' ? 'focused' : ''}
                    required
                  />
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
                    {isLogin ? 'Logging in...' : 'Creating account...'}
                  </>
                ) : (
                  isLogin ? 'Login to Your Account' : 'Create My Account'
                )}
              </button>
            </form>

            <div className="auth-divider">
              <span>or</span>
            </div>

            <div className="auth-footer">
              <p>
                {isLogin ? "Don't have an account? " : 'Already have an account? '}
                <button
                  type="button"
                  className="toggle-link"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setError('');
                    setSuccess('');
                    setFormData({
                      phone_number: '',
                      password: '',
                      confirmPassword: '',
                      first_name: '',
                      last_name: '',
                      email: '',
                      location: ''
                    });
                  }}
                >
                  {isLogin ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </div>

            <div className="guest-option">
              <Link to="/" className="guest-btn">Continue as Guest</Link>
            </div>
          </div>
        </div>
      </div>

      <FooterMUI />
    </>
  );
}

export default LoginRegisterPage;
