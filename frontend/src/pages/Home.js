import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Button,
  Box,
  Container,
  Typography,
  Grid,
} from '@mui/material';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import ProductCardMUI from '../components/ProductCardMUI';
import VendorCardMUI from '../components/VendorCardMUI';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../services/api';
import '../styles/Home.css';
import heroFood from '../images/Food.png';
import heroBurger from '../images/buger.png';
import heroUgali from '../images/ugali.png';
import heroWalikuku from '../images/walikuku.png';
import heroCapture from '../images/capture-the-excitement-and-energy-of-food-delivery-free-photo.png';
import hero1 from '../images/pngtree-3d-render-of-a-food-delivery-application-image_3792449.jpg';
import hero2 from '../images/pngtree-3d-render-of-food-delivery-picture-image_7327073.jpg';
import deliveryIcon from '../images/pngtree-3d-render-of-food-delivery-picture-image_7327073.jpg';

function Home() {
  const { isAuthenticated } = useAuth();
  const [vendors, setVendors] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [promotionsLoading, setPromotionsLoading] = useState(false);

  const categories = ['All', 'Main Course', 'Breakfast', 'Lunch', 'Beverages', 'Appetizers', 'Sides', 'Soups', 'Salads'];

  useEffect(() => {
    fetchData();
    if (isAuthenticated) {
      fetchPromotions();
    }
  }, [isAuthenticated]);

  const heroImages = [heroFood, heroBurger, heroUgali, heroWalikuku, heroCapture, hero1, hero2];
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    // pick a random initial hero image
    setHeroIndex(Math.floor(Math.random() * heroImages.length));
    // rotate every 12s
    const t = setInterval(() => {
      setHeroIndex(i => (i + 1) % heroImages.length);
    }, 12000);
    return () => clearInterval(t);
  }, [heroImages.length]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [vendorsRes, menuRes] = await Promise.all([
        apiClient.get('/vendors'),
        apiClient.get('/menu')
      ]);
      
      setVendors(vendorsRes.data.data);
      setMenuItems(menuRes.data.data);
      setFilteredItems(menuRes.data.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPromotions = async () => {
    try {
      setPromotionsLoading(true);
      const response = await apiClient.get('/auth/promotions');
      setPromotions(response.data.data || []);
    } catch (error) {
      console.error('Error fetching promotions:', error);
      setPromotions([]);
    } finally {
      setPromotionsLoading(false);
    }
  };

  useEffect(() => {
    let items = menuItems;

    if (selectedCategory !== 'All') {
      items = items.filter(item => item.category === selectedCategory);
    }

    if (searchTerm) {
      items = items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredItems(items);
  }, [searchTerm, selectedCategory, menuItems]);

  const getVendorName = (vendorId) => {
    const vendor = vendors.find(v => v.id === vendorId);
    return vendor?.name || 'Unknown Vendor';
  };

  const handleAddToCart = (item) => {
    setCart([...cart, { ...item, cartId: Date.now() }]);
    alert(`${item.name} added to cart!`);
  };

  return (
    <>
      <HeaderMUI />

      {/* Hero Section */}
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(rgba(30,126,52,0.55), rgba(255,149,0,0.35)), url(${heroImages[heroIndex]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
          WebkitBackgroundSize: 'cover',
          MozBackgroundSize: 'cover'
        }}
      >
        <div className="hero-wrapper">
          <div className="hero-content">
            <h1>TASTE LOCAL, DELIVERED FRESH</h1>
            <p>Experience authentic campus cuisine from your favorite local vendors. Hot, delicious, and delivered right to your door.</p>
            <p style={{ fontSize: '0.95rem', opacity: 0.9, marginBottom: '1.5rem' }}>Support mama ntilie while enjoying amazing meals on campus.</p>
            <Button
              variant="contained"
              size="large"
              component={Link}
              to="/menu"
              sx={{
                background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
                color: '#fff',
                fontWeight: 700,
                py: 1.5,
                px: 4,
                borderRadius: '50px',
                boxShadow: '0 8px 25px rgba(255, 140, 66, 0.4)',
                transition: 'all 0.3s ease',
                textTransform: 'uppercase',
                letterSpacing: '1.5px',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 12px 35px rgba(255, 140, 66, 0.6)',
                },
              }}
            >
              Order Now
            </Button>
          </div>
          <div className="hero-visual">
            <img src={deliveryIcon} alt="Food Delivery" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '20px' }} />
          </div>
        </div>
      </section>

      {/* About is available on the About page */}

      {/* Promotions Section - Only for Authenticated Users */}
      {isAuthenticated && (
        <section className="promotions-section">
          <div className="container">
            <div className="section-header">
              <h2>Your Exclusive Offers</h2>
              <p>Special promotions available only for BUZA members</p>
            </div>

            {promotionsLoading ? (
              <div className="loading">Loading your exclusive offers...</div>
            ) : promotions.length === 0 ? (
              <div className="no-results">
                <p>No active promotions at the moment. Check back soon!</p>
              </div>
            ) : (
              <div className="promotions-grid">
                {promotions.map(promo => (
                  <div key={promo.id} className="promotion-card">
                    {promo.image_url && (
                      <img src={promo.image_url} alt={promo.title} className="promo-image" />
                    )}
                    <div className="promo-content">
                      <div className="discount-badge">
                        {promo.discount_type === 'percentage' ? (
                          <span>{promo.discount_value}% OFF</span>
                        ) : (
                          <span>TZS {promo.discount_value}</span>
                        )}
                      </div>
                      <h3>{promo.title}</h3>
                      {promo.min_order_amount && (
                        <p className="promo-condition">
                          Min order: TZS {promo.min_order_amount.toLocaleString()}
                        </p>
                      )}
                      {promo.promo_code && (
                        <div className="promo-code">
                          Code: <strong>{promo.promo_code}</strong>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Guest Promotion CTA - Only for Non-Authenticated Users */}
      {!isAuthenticated && (
        <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#f5efe0' }}>
          <Container maxWidth="lg">
            <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
              <Typography variant="h4" sx={{ fontWeight: 900, color: '#1d5e3f', mb: 2, fontSize: { xs: '1.8rem', md: '2.2rem' } }}>
                Become a BUZA Member
              </Typography>
              <Typography variant="body1" sx={{ color: '#666', fontSize: { xs: '0.95rem', md: '1.05rem' }, maxWidth: 600, mx: 'auto' }}>
                Get access to exclusive perks, special member pricing, and rewarding loyalty benefits
              </Typography>
            </Box>

            <Grid container spacing={{ xs: 2, md: 3 }} sx={{ mb: 4 }} justifyContent="center">
              {[
                { title: 'Special Deals', icon: '🎉', desc: 'Member-only discounts' },
                { title: 'Faster Delivery', icon: '⚡', desc: 'Priority handling for members' },
                { title: 'Earn Rewards', icon: '🏆', desc: 'Points & exclusive perks' },
              ].map((item, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      p: { xs: 2, md: 2.5 },
                      borderRadius: '999px',
                      background: '#fff',
                      boxShadow: '0 6px 22px rgba(29,94,63,0.06)',
                      border: '1px solid rgba(29,94,63,0.06)',
                      minHeight: { xs: '88px', md: '100px' },
                      transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                      cursor: 'pointer',
                      '&:hover': {
                        transform: 'translateY(-6px)',
                        boxShadow: '0 14px 40px rgba(29,94,63,0.12)'
                      }
                    }}
                  >
                    <Box sx={{ fontSize: { xs: '1.6rem', md: '2rem' } }}>{item.icon}</Box>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#1d5e3f' }}>{item.title}</Typography>
                      <Typography variant="caption" sx={{ color: '#666' }}>{item.desc}</Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Box sx={{ textAlign: 'center' }}>
              <Button
                component={Link}
                to="/login"
                variant="contained"
                sx={{
                  background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
                  color: '#fff',
                  fontWeight: 700,
                  px: { xs: 3, md: 5 },
                  py: { xs: 1.2, md: 1.5 },
                  fontSize: { xs: '0.9rem', md: '1rem' },
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    boxShadow: '0 8px 25px rgba(255, 140, 66, 0.4)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                Join BUZA Now
              </Button>
            </Box>
          </Container>
        </Box>
      )}

      {/* Search and Filter Section */}
      <section className="search-filter">
        <div className="container">
          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Search for food, vendors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-buttons">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vendors Section */}
      <section className="featured-vendors">
        <div className="container">
          <div className="section-header">
            <h2>Featured Vendors</h2>
            <p>Browse our collection of quality catering services</p>
          </div>

          {loading ? (
            <div className="loading">Loading vendors...</div>
          ) : (
            <div className="vendors-grid">
              {vendors.slice(0, 4).map(vendor => {
                const itemCount = menuItems.filter(item => item.vendor_id === vendor.id).length;
                return (
                  <VendorCardMUI key={vendor.id} vendor={vendor} itemCount={itemCount} />
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Menu Items Section */}
      <section className="menu-section">
        <div className="container">
          <div className="section-header">
            <h2>Explore Our Menu</h2>
            <p>{filteredItems.length} items available</p>
          </div>

          {loading ? (
            <div className="loading">Loading menu...</div>
          ) : filteredItems.length === 0 ? (
            <div className="no-results">
              <p>No items found matching your criteria</p>
            </div>
          ) : (
            <div className="products-grid">
              {filteredItems.map(item => (
                <ProductCardMUI
                  key={item.id}
                  item={{
                    ...item,
                    vendor_name: getVendorName(item.vendor_id)
                  }}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <div className="container">
          <h2>Why Choose BUZA?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon"></div>
              <h3>Free Delivery</h3>
              <p>Get your food delivered to your campus accommodation at no cost</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon"></div>
              <h3>Affordable Prices</h3>
              <p>Student-friendly prices from local vendors with reliable quality</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon"></div>
              <h3>Easy Ordering</h3>
              <p>WhatsApp integration for quick ordering</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon"></div>
              <h3>Availability</h3>
              <p>Order during service hours</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Order?</h2>
          <p>Join thousands of satisfied students</p>
          <div className="cta-buttons">
            <button className="primary-btn">Start Ordering</button>
            <button className="secondary-btn">Contact Us</button>
          </div>
        </div>
      </section>

      <FooterMUI />
    </>
  );
}

export default Home;
