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
  Dialog,
  TextField,
  Paper,
  IconButton,
  Breadcrumbs,
  Link as MuiLink,
} from '@mui/material';
import {
  ShoppingCart as CartIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  Share as ShareIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
} from '@mui/icons-material';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import { apiClient } from '../services/api';
import { useAuth } from '../context/AuthContext';
import '../styles/ProductCard.css';

function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [product, setProduct] = useState(null);
  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [showReviewDialog, setShowReviewDialog] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [notification, setNotification] = useState({ type: '', message: '' });
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: ''
  });

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      
      // Fetch product details
      const productRes = await apiClient.get(`/menu/${id}`);
      const productData = productRes.data.data;
      setProduct(productData);

      // Fetch vendor details
      if (productData.vendor_id) {
        const vendorRes = await apiClient.get(`/vendors/${productData.vendor_id}`);
        setVendor(vendorRes.data.data);
      }

      // Fetch reviews (if endpoint exists)
      try {
        const reviewsRes = await apiClient.get(`/menu/${id}/reviews`);
        setReviews(reviewsRes.data.data || []);
      } catch (error) {
        // Reviews endpoint may not exist yet
        console.log('Reviews not available');
      }

      // Check if in favorites
      const favorites = JSON.parse(localStorage.getItem('buza_favorites') || '[]');
      setIsFavorite(favorites.some(fav => fav.id === parseInt(id)));
    } catch (error) {
      console.error('Error fetching product:', error);
      showNotificationMessage('error', 'Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  const showNotificationMessage = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification({ type: '', message: '' }), 3000);
  };

  const handleAddToCart = () => {
    try {
      const cart = JSON.parse(localStorage.getItem('buza_cart') || '[]');
      const existingIndex = cart.findIndex(item => item.id === product.id);

      if (existingIndex > -1) {
        cart[existingIndex].quantity += quantity;
      } else {
        cart.push({
          id: product.id,
          vendor_id: product.vendor_id,
          name: product.name,
          description: product.description,
          price: product.price,
          image_url: product.image_url,
          quantity: quantity
        });
      }

      localStorage.setItem('buza_cart', JSON.stringify(cart));
      window.dispatchEvent(new Event('cartUpdated'));
      showNotificationMessage('success', `Added ${quantity} to cart!`);
      setQuantity(1);
    } catch (error) {
      showNotificationMessage('error', 'Failed to add to cart');
    }
  };

  const handleToggleFavorite = () => {
    try {
      const favorites = JSON.parse(localStorage.getItem('buza_favorites') || '[]');
      if (isFavorite) {
        const filtered = favorites.filter(fav => fav.id !== product.id);
        localStorage.setItem('buza_favorites', JSON.stringify(filtered));
      } else {
        favorites.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image_url: product.image_url,
          vendor_id: product.vendor_id
        });
        localStorage.setItem('buza_favorites', JSON.stringify(favorites));
      }
      setIsFavorite(!isFavorite);
    } catch (error) {
      showNotificationMessage('error', 'Failed to update favorites');
    }
  };

  const handleSubmitReview = async () => {
    if (!user) {
      showNotificationMessage('error', 'Please login to submit review');
      return;
    }

    try {
      // Post review to backend (if endpoint exists)
      await apiClient.post(`/menu/${id}/reviews`, {
        rating: reviewForm.rating,
        comment: reviewForm.comment
      });
      
      showNotificationMessage('success', 'Review submitted!');
      setShowReviewDialog(false);
      setReviewForm({ rating: 5, comment: '' });
      fetchProductDetails(); // Refresh reviews
    } catch (error) {
      showNotificationMessage('error', 'Failed to submit review');
    }
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % (product.images?.length || 1));
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? (product.images?.length || 1) - 1 : prev - 1
    );
  };

  if (loading) {
    return (
      <>
        <HeaderMUI />
        <Container sx={{ py: 4, textAlign: 'center' }}>
          <Typography>Loading product details...</Typography>
        </Container>
        <FooterMUI />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <HeaderMUI />
        <Container sx={{ py: 4, textAlign: 'center' }}>
          <Typography color="error">Product not found</Typography>
          <Button onClick={() => navigate('/menu')} sx={{ mt: 2 }}>
            Back to Menu
          </Button>
        </Container>
        <FooterMUI />
      </>
    );
  }

  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <>
      <HeaderMUI />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Breadcrumbs */}
        <Breadcrumbs sx={{ mb: 3 }}>
          <MuiLink
            component="button"
            variant="body2"
            onClick={() => navigate('/')}
            sx={{ cursor: 'pointer' }}
          >
            Home
          </MuiLink>
          <MuiLink
            component="button"
            variant="body2"
            onClick={() => navigate('/menu')}
            sx={{ cursor: 'pointer' }}
          >
            Menu
          </MuiLink>
          <Typography color="textPrimary">{product.name}</Typography>
        </Breadcrumbs>

        {/* Main Product Section */}
        <Grid container spacing={4}>
          {/* Product Image */}
          <Grid item xs={12} md={6}>
            <Card sx={{ position: 'relative', borderRadius: '16px', overflow: 'hidden' }}>
              <Box
                sx={{
                  position: 'relative',
                  paddingBottom: '100%',
                  backgroundColor: '#f5efe0'
                }}
              >
                <Box
                  component="img"
                  src={product.image_url || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDQwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IiM5Q0E0QUYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5Q3VzdG9tZXIgUHJvZHVjdCBJbWFnZTwvdGV4dD4KPC9zdmc+'}
                  alt={product.name}
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
                
                {/* Image Navigation */}
                {product.images && product.images.length > 1 && (
                  <>
                    <IconButton
                      onClick={handlePrevImage}
                      sx={{
                        position: 'absolute',
                        left: 10,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        backgroundColor: 'rgba(255,255,255,0.9)',
                        '&:hover': { backgroundColor: 'rgba(255,255,255,1)' }
                      }}
                    >
                      <ChevronLeftIcon />
                    </IconButton>
                    <IconButton
                      onClick={handleNextImage}
                      sx={{
                        position: 'absolute',
                        right: 10,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        backgroundColor: 'rgba(255,255,255,0.9)',
                        '&:hover': { backgroundColor: 'rgba(255,255,255,1)' }
                      }}
                    >
                      <ChevronRightIcon />
                    </IconButton>
                  </>
                )}
              </Box>
            </Card>
          </Grid>

          {/* Product Info */}
          <Grid item xs={12} md={6}>
            <Stack spacing={3}>
              {/* Category Tag */}
              {product.category && (
                <Chip
                  label={product.category}
                  variant="outlined"
                  size="small"
                  sx={{ width: 'fit-content' }}
                />
              )}

              {/* Title & Rating */}
              <Box>
                <Typography variant="h4" component="h1" gutterBottom>
                  {product.name}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Rating value={parseFloat(averageRating)} readOnly precision={0.1} />
                  <Typography variant="body2" color="textSecondary">
                    {averageRating} ({reviews.length} reviews)
                  </Typography>
                </Box>
              </Box>

              {/* Vendor Info */}
              {vendor && (
                <Paper
                  sx={{
                    p: 2,
                    backgroundColor: '#f9f9f9',
                    cursor: 'pointer',
                    '&:hover': { backgroundColor: '#f0f0f0' }
                  }}
                  onClick={() => navigate(`/vendor/${vendor.id}`)}
                >
                  <Typography variant="subtitle2" color="textSecondary">
                    Sold by
                  </Typography>
                  <Typography variant="h6">{vendor.name}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {vendor.location}
                  </Typography>
                </Paper>
              )}

              {/* Description */}
              <Box>
                <Typography variant="h6" gutterBottom>
                  Description
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {product.description || 'No description available'}
                </Typography>
              </Box>

              {/* Price */}
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1d5e3f' }}>
                  TZS {product.price?.toLocaleString() || 0}
                </Typography>
                {product.available === 0 && (
                  <Chip label="Out of Stock" color="error" size="small" sx={{ mt: 1 }} />
                )}
              </Box>

              {/* Quantity Selector */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography>Quantity:</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '8px' }}>
                  <Button
                    size="small"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    sx={{ minWidth: '40px' }}
                  >
                    −
                  </Button>
                  <Typography sx={{ px: 2, fontWeight: 'bold', minWidth: '40px', textAlign: 'center' }}>
                    {quantity}
                  </Typography>
                  <Button
                    size="small"
                    onClick={() => setQuantity(quantity + 1)}
                    sx={{ minWidth: '40px' }}
                  >
                    +
                  </Button>
                </Box>
              </Box>

              {/* Action Buttons */}
              <Stack direction="row" spacing={2}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<CartIcon />}
                  onClick={handleAddToCart}
                  disabled={product.available === 0}
                  sx={{
                    flex: 1,
                    backgroundColor: '#1d5e3f',
                    '&:hover': { backgroundColor: '#2d7e4f' }
                  }}
                >
                  Add to Cart
                </Button>
                <IconButton
                  onClick={handleToggleFavorite}
                  sx={{
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    backgroundColor: isFavorite ? '#fff3cd' : '#fff'
                  }}
                >
                  {isFavorite ? (
                    <FavoriteIcon sx={{ color: '#ff6b6b' }} />
                  ) : (
                    <FavoriteBorderIcon />
                  )}
                </IconButton>
                <IconButton
                  sx={{ border: '1px solid #ddd', borderRadius: '8px' }}
                >
                  <ShareIcon />
                </IconButton>
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        {/* Reviews Section */}
        <Box sx={{ mt: 6 }}>
          <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
            Customer Reviews ({reviews.length})
          </Typography>

          {user && (
            <Button
              variant="outlined"
              onClick={() => setShowReviewDialog(true)}
              sx={{ mb: 3 }}
            >
              Write a Review
            </Button>
          )}

          {reviews.length > 0 ? (
            <Stack spacing={2}>
              {reviews.map((review) => (
                <Card key={review.id} sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Box>
                      <Rating value={review.rating} readOnly size="small" />
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        {review.comment}
                      </Typography>
                    </Box>
                    <Typography variant="caption" color="textSecondary">
                      {new Date(review.created_at).toLocaleDateString()}
                    </Typography>
                  </Box>
                </Card>
              ))}
            </Stack>
          ) : (
            <Typography variant="body2" color="textSecondary">
              No reviews yet. Be the first to review!
            </Typography>
          )}
        </Box>

        {/* Review Dialog */}
        <Dialog open={showReviewDialog} onClose={() => setShowReviewDialog(false)} maxWidth="sm" fullWidth>
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Write Your Review
            </Typography>
            <Stack spacing={2}>
              <Box>
                <Typography gutterBottom>Rating</Typography>
                <Rating
                  value={reviewForm.rating}
                  onChange={(e, value) =>
                    setReviewForm({ ...reviewForm, rating: value })
                  }
                  size="large"
                />
              </Box>
              <TextField
                label="Your Review"
                multiline
                rows={4}
                value={reviewForm.comment}
                onChange={(e) =>
                  setReviewForm({ ...reviewForm, comment: e.target.value })
                }
                placeholder="Share your experience with this product..."
              />
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                <Button onClick={() => setShowReviewDialog(false)}>Cancel</Button>
                <Button
                  variant="contained"
                  onClick={handleSubmitReview}
                  sx={{ backgroundColor: '#1d5e3f' }}
                >
                  Submit Review
                </Button>
              </Box>
            </Stack>
          </Box>
        </Dialog>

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
              zIndex: 1000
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

export default ProductDetailsPage;
