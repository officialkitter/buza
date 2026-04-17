import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import api from '../services/api';
import '../styles/Cart.css';

const SUPPORT_WHATSAPP_NUMBER = '255789123456';

function CartPage() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ type: '', message: '' });
  const [checkoutForm, setCheckoutForm] = useState({
    customer_phone: '',
    delivery_location: '',
    payment_method: 'instruction',
    special_instructions: ''
  });
  const [showCheckout, setShowCheckout] = useState(false);

  // Load cart from localStorage
  useEffect(() => {
    loadCart();
    fetchVendors();
    // Load phone from previous sessions
    const savedPhone = localStorage.getItem('buza_customer_phone');
    if (savedPhone) {
      setCheckoutForm(prev => ({ ...prev, customer_phone: savedPhone }));
    }
  }, []);

  const loadCart = () => {
    const savedCart = localStorage.getItem('buza_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        setCart([]);
      }
    }
  };

  const fetchVendors = async () => {
    try {
      const response = await api.get('/vendors');
      if (response.data.success) {
        setVendors(response.data.data || []);
      }
    } catch (error) {
      console.error('Error fetching vendors:', error);
    }
  };

  const saveCart = (newCart) => {
    localStorage.setItem('buza_cart', JSON.stringify(newCart));
    setCart(newCart);
  };

  const updateQuantity = (index, quantity) => {
    if (quantity <= 0) {
      removeItem(index);
      return;
    }
    const newCart = [...cart];
    newCart[index].quantity = quantity;
    saveCart(newCart);
  };

  const removeItem = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    saveCart(newCart);
    showNotification('success', 'Item removed from cart');
  };

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification({ type: '', message: '' }), 3000);
  };

  const calculateTotals = () => {
    let subtotal = 0;
    cart.forEach(item => {
      subtotal += (item.price || 0) * (item.quantity || 1);
    });
    const deliveryFee = 0; // Free delivery
    const total = subtotal + deliveryFee;
    return { subtotal, deliveryFee, total };
  };

  const handleCheckoutChange = (e) => {
    const { name, value } = e.target;
    setCheckoutForm(prev => ({ ...prev, [name]: value }));
  };

  const generateOrderMessage = () => {
    if (cart.length === 0) return '';
    
    let message = 'New BUZA Order:\n\n';
    let vendorGrouped = {};
    
    cart.forEach(item => {
      const vendorId = item.vendor_id;
      if (!vendorGrouped[vendorId]) {
        vendorGrouped[vendorId] = [];
      }
      vendorGrouped[vendorId].push(item);
    });

    Object.keys(vendorGrouped).forEach(vendorId => {
      const vendor = vendors.find(v => v.id === parseInt(vendorId));
      if (vendor) {
        message += `📍 From: ${vendor.name}\n`;
        vendorGrouped[vendorId].forEach(item => {
          message += `  • ${item.name} x${item.quantity} - TZS ${(item.price * item.quantity).toFixed(2)}\n`;
        });
        message += '\n';
      }
    });

    const { subtotal, total } = calculateTotals();
    message += `Subtotal: TZS ${subtotal.toFixed(2)}\n`;
    message += `Delivery: FREE\n`;
    message += `Total: TZS ${total.toFixed(2)}\n\n`;
    
    message += `Customer: ${checkoutForm.customer_phone}\n`;
    message += `Location: ${checkoutForm.delivery_location}\n`;
    message += `Payment: ${checkoutForm.payment_method === 'instruction' ? 'Payment Instructions' : checkoutForm.payment_method}\n`;
    
    if (checkoutForm.special_instructions) {
      message += `Notes: ${checkoutForm.special_instructions}\n`;
    }

    return message;
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();

    // Validation
    if (!checkoutForm.customer_phone.trim()) {
      showNotification('error', 'Please enter your phone number');
      return;
    }

    if (!checkoutForm.delivery_location.trim()) {
      showNotification('error', 'Please enter your delivery location');
      return;
    }

    if (cart.length === 0) {
      showNotification('error', 'Your cart is empty');
      return;
    }

    setLoading(true);

    try {
      // Save phone for future orders
      localStorage.setItem('buza_customer_phone', checkoutForm.customer_phone);

      // Generate WhatsApp message
      const orderMessage = generateOrderMessage();
      const encodedMessage = encodeURIComponent(orderMessage);
      const whatsappUrl = `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodedMessage}`;

      showNotification('success', 'Opening WhatsApp to complete your order...');

      // Store order details temporarily for confirmation
      localStorage.setItem('buza_pending_order', JSON.stringify({
        items: cart,
        customer_phone: checkoutForm.customer_phone,
        delivery_location: checkoutForm.delivery_location,
        payment_method: checkoutForm.payment_method,
        special_instructions: checkoutForm.special_instructions,
        total: calculateTotals().total,
        timestamp: new Date().toISOString()
      }));

      // Open WhatsApp
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        // Clear cart after opening WhatsApp
        setTimeout(() => {
          saveCart([]);
          setShowCheckout(false);
          setCheckoutForm(prev => ({
            ...prev,
            delivery_location: '',
            special_instructions: ''
          }));
          showNotification('success', 'Order sent! Clearing cart...');
        }, 1000);
      }, 500);

    } catch (error) {
      console.error('Error processing order:', error);
      showNotification('error', 'Failed to process order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const { subtotal, total } = calculateTotals();

  return (
    <>
      <HeaderMUI />
      
      <div className="cart-container">
        <div className="cart-content">
          {notification.message && (
            <div className={`notification notification-${notification.type}`}>
              {notification.message}
            </div>
          )}

          <div className="cart-header">
            <h1>Shopping Cart</h1>
            <p>{cart.length} item{cart.length !== 1 ? 's' : ''} in your cart</p>
          </div>

          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h2>Your Cart is Empty</h2>
              <p>Start adding delicious meals from our vendor partners</p>
              <button 
                className="primary-btn"
                onClick={() => navigate('/menu')}
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="cart-layout">
              {/* Cart Items */}
              <div className="cart-items">
                <div className="items-header">
                  <h2>Order Items</h2>
                </div>
                
                <div className="items-list">
                  {cart.map((item, index) => {
                    const vendor = vendors.find(v => v.id === item.vendor_id);
                    return (
                      <div key={index} className="cart-item">
                        <div className="item-image">
                          {item.image_url ? (
                            <img src={item.image_url} alt={item.name} />
                          ) : (
                            <div className="image-placeholder">🍽️</div>
                          )}
                        </div>

                        <div className="item-details">
                          <div className="item-vendor">
                            <span className="vendor-badge">{vendor?.name || 'Vendor'}</span>
                          </div>
                          <h3 className="item-name">{item.name}</h3>
                          <p className="item-description">{item.description || 'Delicious meal'}</p>
                          <div className="item-price">
                            TZS {(item.price || 0).toFixed(2)} per unit
                          </div>
                        </div>

                        <div className="item-actions">
                          <div className="quantity-control">
                            <button 
                              className="qty-btn"
                              onClick={() => updateQuantity(index, (item.quantity || 1) - 1)}
                            >
                              −
                            </button>
                            <input 
                              type="number"
                              value={item.quantity || 1}
                              onChange={(e) => updateQuantity(index, parseInt(e.target.value) || 1)}
                              className="qty-input"
                              min="1"
                            />
                            <button 
                              className="qty-btn"
                              onClick={() => updateQuantity(index, (item.quantity || 1) + 1)}
                            >
                              +
                            </button>
                          </div>
                          <div className="item-subtotal">
                            <div className="subtotal-label">Subtotal</div>
                            <div className="subtotal-amount">
                              TZS {((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                            </div>
                          </div>
                          <button 
                            className="remove-btn"
                            onClick={() => removeItem(index)}
                            title="Remove item"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Cart Summary & Checkout */}
              <div className="cart-sidebar">
                <div className="order-summary">
                  <h2>Order Summary</h2>
                  
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>TZS {subtotal.toFixed(2)}</span>
                  </div>

                  <div className="summary-row delivery">
                    <span>Delivery (Free to Campus)</span>
                    <span className="free-badge">FREE</span>
                  </div>

                  <div className="summary-divider"></div>

                  <div className="summary-total">
                    <span>Total</span>
                    <span>TZS {total.toFixed(2)}</span>
                  </div>

                  {!showCheckout ? (
                    <button 
                      className="primary-btn checkout-btn"
                      onClick={() => setShowCheckout(true)}
                    >
                      Proceed to Checkout
                    </button>
                  ) : (
                    <form onSubmit={handleSubmitOrder} className="checkout-form">
                      <div className="form-group">
                        <label>Phone Number</label>
                        <div className="input-wrapper">
                          <span className="prefix">+</span>
                          <input
                            type="tel"
                            name="customer_phone"
                            value={checkoutForm.customer_phone}
                            onChange={handleCheckoutChange}
                            placeholder="255789123456"
                            required
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label>Delivery Location</label>
                        <input
                          type="text"
                          name="delivery_location"
                          value={checkoutForm.delivery_location}
                          onChange={handleCheckoutChange}
                          placeholder="e.g., Main Hostel A, Room 201"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label>Payment Method</label>
                        <select
                          name="payment_method"
                          value={checkoutForm.payment_method}
                          onChange={handleCheckoutChange}
                        >
                          <option value="instruction">Payment Instructions</option>
                          <option value="mpesa">M-Pesa</option>
                          <option value="tigo">Tigo Pesa</option>
                          <option value="airtel">Airtel Money</option>
                          <option value="cash">Cash on Delivery</option>
                        </select>
                      </div>

                      <div className="form-group">
                        <label>Special Instructions (Optional)</label>
                        <textarea
                          name="special_instructions"
                          value={checkoutForm.special_instructions}
                          onChange={handleCheckoutChange}
                          placeholder="e.g., No onions, extra spicy, etc."
                          rows="3"
                        />
                      </div>

                      <div className="checkout-info">
                        <p>You'll be redirected to WhatsApp to complete your order</p>
                      </div>

                      <div className="button-group">
                        <button 
                          type="submit"
                          className="primary-btn submit-btn"
                          disabled={loading}
                        >
                          {loading ? 'Processing...' : 'Continue to WhatsApp'}
                        </button>
                        <button 
                          type="button"
                          className="secondary-btn"
                          onClick={() => setShowCheckout(false)}
                          disabled={loading}
                        >
                          Back to Cart
                        </button>
                      </div>
                    </form>
                  )}

                  <button 
                    className="secondary-btn continue-shopping"
                    onClick={() => navigate('/menu')}
                  >
                    Continue Shopping
                  </button>
                </div>

                <div className="delivery-info">
                  <h3>Delivery Details</h3>
                  <div className="info-item">
                    <span className="icon">⚡</span>
                    <div>
                      <strong>Fast Delivery</strong>
                      <p>Delivered within 30-45 minutes</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <span className="icon">✓</span>
                    <div>
                      <strong>Free Campus Delivery</strong>
                      <p>No delivery charges for campus locations</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <span className="icon">🍽️</span>
                    <div>
                      <strong>Fresh & Hot</strong>
                      <p>Prepared fresh and packed carefully</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <FooterMUI />
    </>
  );
}

export default CartPage;
