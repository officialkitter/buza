import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import ProductCardMUI from '../components/ProductCardMUI';
import { apiClient } from '../services/api';
import '../styles/Home.css';

function MenuPage() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        const res = await apiClient.get('/menu');
        setMenuItems(res.data.data || []);
      } catch (err) {
        console.error('Error fetching menu:', err);
        setMenuItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  const handleAddToCart = (item) => {
    try {
      // Get existing cart from localStorage
      const existingCart = JSON.parse(localStorage.getItem('buza_cart') || '[]');
      
      // Check if item already exists in cart
      const existingIndex = existingCart.findIndex(
        cartItem => cartItem.id === item.id
      );

      if (existingIndex > -1) {
        // Increment quantity if item already exists
        existingCart[existingIndex].quantity += 1;
      } else {
        // Add new item to cart
        existingCart.push({
          id: item.id,
          vendor_id: item.vendor_id,
          name: item.name,
          description: item.description,
          price: item.price,
          image_url: item.image_url,
          quantity: 1
        });
      }

      // Save updated cart
      localStorage.setItem('buza_cart', JSON.stringify(existingCart));

      // Show notification and update cart count
      setNotification(`${item.name} added to cart!`);
      setTimeout(() => setNotification(''), 2000);

      // Dispatch custom event to update header cart count
      window.dispatchEvent(new Event('cartUpdated'));
    } catch (error) {
      console.error('Error adding to cart:', error);
      setNotification('Failed to add item to cart');
      setTimeout(() => setNotification(''), 2000);
    }
  };

  const handleGoToCart = () => {
    navigate('/cart');
  };

  return (
    <>
      <HeaderMUI />
      
      {notification && (
        <div className="notification">
          ✓ {notification}
        </div>
      )}

      <section className="menu-section">
        <div className="container">
          <div className="section-header">
            <h2>Menu</h2>
            <p>Explore all available menu items from our vendors</p>
          </div>

          {loading ? (
            <div className="loading">Loading menu...</div>
          ) : menuItems.length === 0 ? (
            <div className="no-results">No menu items available</div>
          ) : (
            <>
              <div className="products-grid">
                {menuItems.map(item => (
                  <ProductCardMUI 
                    key={item.id} 
                    item={item} 
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
              <div className="menu-cta">
                <button 
                  className="primary-btn"
                  onClick={handleGoToCart}
                >
                  View Your Cart
                </button>
              </div>
            </>
          )}
        </div>
      </section>
      <FooterMUI />
    </>
  );
}

export default MenuPage;
