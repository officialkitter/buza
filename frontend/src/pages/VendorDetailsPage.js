import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Rating,
  Stack,
  Chip,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  OpenInNew as OpenNewIcon,
  WhatsApp as WhatsAppIcon,
} from '@mui/icons-material';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import ProductCardMUI from '../components/ProductCardMUI';
import { apiClient } from '../services/api';
import '../styles/Home.css';

function VendorDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [vendor, setVendor] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [vendorReviews, setVendorReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState({ type: '', message: '' });
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredItems, setFilteredItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showItemDialog, setShowItemDialog] = useState(false);

  useEffect(() => {
    fetchVendorDetails();
  }, [id]);

  useEffect(() => {
    filterByCategory();
  }, [selectedCategory, menuItems]);

  const fetchVendorDetails = async () => {
    try {
      setLoading(true);

      // Fetch vendor info
      const vendorRes = await apiClient.get(`/vendors/${id}`);
      setVendor(vendorRes.data.data);

      // Fetch vendor's menu items
      const menuRes = await apiClient.get(`/menu/vendor/${id}`);
      const items = menuRes.data.data || [];
      setMenuItems(items);

      // Extract unique categories
      const cats = ['All', ...new Set(items.map(item => item.category).filter(Boolean))];
      setCategories(cats);

      // Fetch vendor reviews (if endpoint exists)
      try {
        const reviewsRes = await apiClient.get(`/vendors/${id}/reviews`);
        setVendorReviews(reviewsRes.data.data || []);
      } catch (error) {
        console.log('Vendor reviews not available');
      }
    } catch (error) {
      console.error('Error fetching vendor details:', error);
      showNotificationMessage('error', 'Failed to load vendor details');
    } finally {
      setLoading(false);
    }
  };

  const filterByCategory = () => {
    if (selectedCategory === 'All') {
      setFilteredItems(menuItems);
    } else {
      setFilteredItems(menuItems.filter(item => item.category === selectedCategory));
    }
  };

  const showNotificationMessage = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification({ type: '', message: '' }), 3000);
  };

  const handleAddToCart = (item) => {
    try {
      const cart = JSON.parse(localStorage.getItem('buza_cart') || '[]');
      const existingIndex = cart.findIndex(cartItem => cartItem.id === item.id);

      if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
      } else {
        cart.push({
          id: item.id,
          vendor_id: item.vendor_id,
          name: item.name,
          description: item.description,
          price: item.price,
          image_url: item.image_url,
          quantity: 1
        });
      }

      localStorage.setItem('buza_cart', JSON.stringify(cart));
      window.dispatchEvent(new Event('cartUpdated'));
      showNotificationMessage('success', `${item.name} added to cart!`);
    } catch (error) {
      showNotificationMessage('error', 'Failed to add to cart');
    }
  };

  const handleViewDetails = (item) => {
    navigate(`/product/${item.id}`);
  };

  const handleContactVendor = () => {
    if (vendor?.phone) {
      const message = `Hi ${vendor.name}, I'm interested in your food. Can you tell me more about your menu?`;
      const whatsappUrl = `https://wa.me/${vendor.phone}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    }
  };

  if (loading) {
    return (
      <>
        <HeaderMUI />
        <Container sx={{ py: 4, textAlign: 'center' }}>
          <Typography>Loading vendor details...</Typography>
        </Container>
        <FooterMUI />
      </>
    );
  }

  if (!vendor) {
    return (
      <>
        <HeaderMUI />
        <Container sx={{ py: 4, textAlign: 'center' }}>
          <Typography color="error">Vendor not found</Typography>
          <Button onClick={() => navigate('/vendors')} sx={{ mt: 2 }}>
            Back to Vendors
          </Button>
        </Container>
        <FooterMUI />
      </>
    );
  }

  const averageRating = vendorReviews.length > 0
    ? (vendorReviews.reduce((sum, r) => sum + r.rating, 0) / vendorReviews.length).toFixed(1)
    : 0;

  return (
    <>
      <HeaderMUI />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Vendor Header */}
        <Paper
          sx={{
            p: 4,
            backgroundColor: '#f9f9f9',
            borderRadius: '12px',
            mb: 4,
            backgroundImage: 'linear-gradient(135deg, #1d5e3f 0%, #2d7e4f 100%)',
            color: 'white',
          }}
        >
          <Grid container spacing={4} alignItems="center">
            {/* Vendor Logo/Image */}
            <Grid item xs={12} sm={3}>
              <Box
                sx={{
                  width: '100%',
                  aspectRatio: '1',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  border: '3px solid rgba(255,255,255,0.3)',
                }}
              >
                <Box
                  component="img"
                  src={vendor.image_url || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5Q0E0QUYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5WZWRvciBJbWFnZTwvdGV4dD4KPC9zdmc+'}
                  alt={vendor.name}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </Box>
            </Grid>

            {/* Vendor Info */}
            <Grid item xs={12} sm={9}>
              <Stack spacing={2}>
                <Typography variant="h3" component="h1">
                  {vendor.name}
                </Typography>

                {/* Rating */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Rating value={parseFloat(averageRating)} readOnly precision={0.1} sx={{ color: '#ffc107' }} />
                  <Typography variant="body2">
                    {averageRating} ({vendorReviews.length} reviews)
                  </Typography>
                  {vendor.status === 'active' && (
                    <Chip
                      label="Open Now"
                      color="success"
                      size="small"
                      sx={{ backgroundColor: 'rgba(76, 175, 80, 0.7)' }}
                    />
                  )}
                </Box>

                {/* Location & Phone */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {vendor.location && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <LocationIcon fontSize="small" />
                      <Typography variant="body2">{vendor.location}</Typography>
                    </Box>
                  )}
                  {vendor.phone && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <PhoneIcon fontSize="small" />
                      <Typography variant="body2">{vendor.phone}</Typography>
                    </Box>
                  )}
                </Box>

                {/* Vendor Type */}
                {vendor.vendor_type && (
                  <Chip
                    label={vendor.vendor_type}
                    size="small"
                    sx={{
                      width: 'fit-content',
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      color: 'white',
                    }}
                  />
                )}

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', gap: 2, pt: 2 }}>
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: 'white',
                      color: '#1d5e3f',
                      '&:hover': { backgroundColor: '#f0f0f0' },
                    }}
                    startIcon={<WhatsAppIcon />}
                    onClick={handleContactVendor}
                  >
                    Contact Vendor
                  </Button>
                  <Button
                    variant="outlined"
                    sx={{
                      borderColor: 'white',
                      color: 'white',
                      '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
                    }}
                  >
                    Call Now
                  </Button>
                </Box>
              </Stack>
            </Grid>
          </Grid>
        </Paper>

        {/* Menu Section */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
            Menu ({menuItems.length} items)
          </Typography>

          {/* Category Filter */}
          {categories.length > 1 && (
            <Box sx={{ display: 'flex', gap: 2, mb: 3, overflowX: 'auto', pb: 1 }}>
              {categories.map((category) => (
                <Chip
                  key={category}
                  label={category}
                  onClick={() => setSelectedCategory(category)}
                  color={selectedCategory === category ? 'primary' : 'default'}
                  variant={selectedCategory === category ? 'filled' : 'outlined'}
                  sx={{
                    backgroundColor: selectedCategory === category ? '#1d5e3f' : 'transparent',
                    color: selectedCategory === category ? 'white' : 'inherit',
                    flexShrink: 0,
                  }}
                />
              ))}
            </Box>
          )}

          {/* Menu Items Grid */}
          {filteredItems.length > 0 ? (
            <Grid container spacing={3}>
              {filteredItems.map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.id}>
                  <ProductCardMUI
                    product={item}
                    onAddToCart={handleAddToCart}
                    onViewDetails={handleViewDetails}
                  />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Typography color="textSecondary" sx={{ textAlign: 'center', py: 4 }}>
              No items available in this category
            </Typography>
          )}
        </Box>

        {/* Reviews Section */}
        {vendorReviews.length > 0 && (
          <Box sx={{ mt: 6 }}>
            <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
              Customer Reviews ({vendorReviews.length})
            </Typography>

            <Stack spacing={2}>
              {vendorReviews.map((review) => (
                <Card key={review.id} sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Box>
                      <Box sx={{ display: 'flex', mb: 1 }}>
                        <Rating value={review.rating} readOnly size="small" />
                      </Box>
                      <Typography variant="body2">{review.comment}</Typography>
                    </Box>
                    <Typography variant="caption" color="textSecondary">
                      {new Date(review.created_at).toLocaleDateString()}
                    </Typography>
                  </Box>
                </Card>
              ))}
            </Stack>
          </Box>
        )}

        {/* Notification */}
        {notification.message && (
          <Box
            sx={{
              position: 'fixed',
              bottom: 20,
              right: 20,
              backgroundColor: notification.type === 'success' ? '#4caf50' : '#f44336',
              color: 'white',
              p: 2,
              borderRadius: '8px',
              zIndex: 1000,
            }}
          >
            {notification.message}
          </Box>
        )}
      </Container>
      <FooterMUI />
    </>
  );
}

export default VendorDetailsPage;
