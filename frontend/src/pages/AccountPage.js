import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../services/api';
import '../styles/Account.css';

function AccountPage() {
  const navigate = useNavigate();
  const { user, logout, updateProfile, token } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState([]);
  const [pendingOrders, setPendingOrders] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const [profileData, setProfileData] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    email: user?.email || '',
    location: user?.location || '',
    phone_number: user?.phone_number || ''
  });

  useEffect(() => {
    if (activeTab === 'orders') {
      fetchOrders();
      loadPendingOrders();
    } else if (activeTab === 'promotions') {
      fetchPromotions();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const loadPendingOrders = () => {
    try {
      const pending = localStorage.getItem('buza_pending_order');
      if (pending) {
        const orderData = JSON.parse(pending);
        // Create a formatted pending order object
        setPendingOrders([{
          id: 'PENDING-' + Date.now(),
          status: 'pending',
          items: orderData.items || [],
          total_amount: orderData.total || 0,
          customer_phone: orderData.customer_phone || user?.phone_number,
          delivery_location: orderData.delivery_location || '',
          payment_method: orderData.payment_method || 'Payment Instructions',
          special_instructions: orderData.special_instructions || '',
          created_at: new Date().toISOString()
        }]);
      } else {
        setPendingOrders([]);
      }
    } catch (error) {
      console.error('Error loading pending orders:', error);
      setPendingOrders([]);
    }
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(response.data.data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPromotions = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/auth/promotions', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPromotions(response.data.data || []);
    } catch (error) {
      console.error('Error fetching promotions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async () => {
    try {
      setLoading(true);
      await updateProfile(profileData);
      setEditMode(false);
      setSuccessMessage('Profile updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error updating profile:', error);
      alert(error.response?.data?.message || 'Error updating profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/');
    }
  };

  return (
    <>
      <HeaderMUI />

      <div className="account-container">
        {/* Account Header */}
        <div className="account-header">
          <div className="header-content">
            <h1>My Account</h1>
            <p>Manage your profile, orders, and promotions</p>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {successMessage && <div className="success-message">{successMessage}</div>}

        {/* Account Navigation */}
        <div className="account-tabs">
          <button
            className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            Profile
          </button>
          <button
            className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            Orders
          </button>
          <button
            className={`tab-btn ${activeTab === 'promotions' ? 'active' : ''}`}
            onClick={() => setActiveTab('promotions')}
          >
            Promotions
          </button>
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <section className="account-section">
            <h2>Profile Information</h2>
            
            <div className="profile-card">
              {!editMode ? (
                <div className="profile-view">
                  <div className="profile-info">
                    <div className="info-row">
                      <label>Name:</label>
                      <p>{user?.first_name} {user?.last_name}</p>
                    </div>
                    <div className="info-row">
                      <label>Phone:</label>
                      <p>{user?.phone_number}</p>
                    </div>
                    <div className="info-row">
                      <label>Email:</label>
                      <p>{user?.email || 'Not provided'}</p>
                    </div>
                    <div className="info-row">
                      <label>Location:</label>
                      <p>{user?.location || 'Not provided'}</p>
                    </div>
                  </div>
                  <button className="edit-btn" onClick={() => setEditMode(true)}>
                    Edit Profile
                  </button>
                </div>
              ) : (
                <form className="profile-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>First Name</label>
                      <input
                        type="text"
                        name="first_name"
                        value={profileData.first_name}
                        onChange={handleProfileChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Last Name</label>
                      <input
                        type="text"
                        name="last_name"
                        value={profileData.last_name}
                        onChange={handleProfileChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleProfileChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      name="location"
                      value={profileData.location}
                      onChange={handleProfileChange}
                      placeholder="Your campus location/hostel"
                    />
                  </div>

                  <div className="form-actions">
                    <button
                      type="button"
                      className="save-btn"
                      onClick={handleSaveProfile}
                      disabled={loading}
                    >
                      {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={() => setEditMode(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </section>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <section className="account-section">
              <h2>Order History</h2>

            {loading ? (
              <p className="loading">Loading orders...</p>
            ) : (
              <>
                {/* Pending Orders Section */}
                {pendingOrders.length > 0 && (
                  <div className="pending-orders-section">
                    <h3 className="section-subtitle">🔄 Pending Orders</h3>
                    <p className="section-description">Orders waiting for vendor confirmation</p>
                    <div className="orders-list">
                      {pendingOrders.map(order => (
                        <div key={order.id} className="order-card pending">
                          <div className="order-header">
                            <div>
                              <h3>Order #{order.id}</h3>
                              <p className="order-date">
                                {new Date(order.created_at).toLocaleDateString()}
                              </p>
                            </div>
                            <span className="order-status pending">
                              ⏳ Pending Confirmation
                            </span>
                          </div>
                          <div className="order-details">
                            <p><strong>Amount:</strong> TZS {(order.total_amount || 0).toLocaleString()}</p>
                            <p><strong>Payment Method:</strong> {order.payment_method}</p>
                            <p><strong>Delivery Location:</strong> {order.delivery_location}</p>
                            {order.items && order.items.length > 0 && (
                              <div className="order-items">
                                <strong>Items:</strong>
                                <ul>
                                  {order.items.map((item, idx) => (
                                    <li key={idx}>{item.name} × {item.quantity}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            {order.special_instructions && (
                              <p><strong>Special Instructions:</strong> {order.special_instructions}</p>
                            )}
                          </div>
                          <div className="order-actions">
                            <button 
                              className="action-btn secondary"
                              onClick={() => {
                                localStorage.removeItem('buza_pending_order');
                                loadPendingOrders();
                              }}
                            >
                              ✕ Clear
                            </button>
                            <button 
                              className="action-btn primary"
                              onClick={() => navigate('/cart')}
                            >
                              ← Back to Cart
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Completed Orders Section */}
                {orders.length === 0 && pendingOrders.length === 0 ? (
                  <div className="empty-state">
                    <p>No orders yet</p>
                    <p className="subtitle">Start ordering from your favorite vendors.</p>
                    <button className="cta-btn" onClick={() => navigate('/')}>
                      Browse Vendors
                    </button>
                  </div>
                ) : (
                  <>
                    {orders.length > 0 && (
                      <>
                        <h3 className="section-subtitle">✓ Completed Orders</h3>
                        <div className="orders-list">
                          {orders.map(order => (
                            <div key={order.id} className="order-card">
                              <div className="order-header">
                                <div>
                                  <h3>Order #{order.id}</h3>
                                  <p className="order-date">
                                    {new Date(order.created_at).toLocaleDateString()}
                                  </p>
                                </div>
                                <span className={`order-status ${order.status}`}>
                                  {order.status === 'delivered' && '✓'} {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                </span>
                              </div>
                              <div className="order-details">
                                <p><strong>Amount:</strong> TZS {(order.total_amount || 0).toLocaleString()}</p>
                                <p><strong>Payment:</strong> {order.payment_status}</p>
                                <p><strong>Delivery Time:</strong> {order.delivery_time || 'Standard'}</p>
                              </div>
                              <div className="order-actions">
                                <button 
                                  className="action-btn primary"
                                  onClick={() => navigate('/menu')}
                                >
                                  Order Again
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </>
                )}
              </>
            )}
          </section>
        )}

        {/* Promotions Tab */}
        {activeTab === 'promotions' && (
          <section className="account-section">
            <h2>Exclusive Promotions & Offers</h2>
            <p className="promo-intro">As a registered BUZA customer, enjoy these exclusive deals.</p>

            {loading ? (
              <p className="loading">Loading promotions...</p>
            ) : promotions.length === 0 ? (
              <div className="empty-state">
                <p>No active promotions</p>
                <p className="subtitle">Check back soon for offers.</p>
              </div>
            ) : (
              <div className="promotions-grid">
                {promotions.map(promo => (
                  <div key={promo.id} className="promo-card">
                    {promo.image_url && (
                      <div
                        className="promo-image"
                        style={{ backgroundImage: `url(${promo.image_url})` }}
                      />
                    )}
                    <div className="promo-content">
                      <h3>{promo.title}</h3>
                      <p className="promo-description">{promo.description}</p>
                      
                      <div className="promo-details">
                        <div className="discount-badge">
                          {promo.discount_type === 'percentage'
                            ? `${promo.discount_value}%`
                            : `TZS ${promo.discount_value.toLocaleString()}`} OFF
                        </div>
                        {promo.promo_code && (
                          <div className="promo-code">
                            Code: <strong>{promo.promo_code}</strong>
                          </div>
                        )}
                      </div>

                      {promo.min_order_amount > 0 && (
                        <p className="promo-condition">
                          Min. order: TZS {promo.min_order_amount.toLocaleString()}
                        </p>
                      )}

                      <button className="use-promo-btn">
                        Use Offer
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      <FooterMUI />
    </>
  );
}

export default AccountPage;
