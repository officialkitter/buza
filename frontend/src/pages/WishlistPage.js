import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  IconButton,
  Stack,
  Alert,
  Chip,
} from '@mui/material';
import {
  DeleteOutline as DeleteIcon,
  ShoppingCart as CartIcon,
  FavoriteBorder as FavoriteIcon,
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import { useWishlist } from '../hooks/useWishlist';

function WishlistPage() {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();

  const addToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem('buza_cart') || '[]');
    const exists = cart.find((c) => c.id === item.id);

    if (!exists) {
      cart.push({
        ...item,
        quantity: 1,
        addedAt: new Date().toISOString(),
      });
      localStorage.setItem('buza_cart', JSON.stringify(cart));
      removeFromWishlist(item.id);
      window.dispatchEvent(new Event('cartUpdated'));
    }
  };

  return (
    <>
      <HeaderMUI />

      <Container maxWidth="lg" sx={{ py: 5 }}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#1d5e3f', mb: 1 }}>
              ❤️ My Wishlist
            </Typography>
            <Typography variant="body1" sx={{ color: '#666' }}>
              {wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved
            </Typography>
          </Box>
          {wishlist.length > 0 && (
            <Button
              variant="outlined"
              color="error"
              onClick={clearWishlist}
              sx={{
                textTransform: 'capitalize',
                borderColor: '#ff6b6b',
                color: '#ff6b6b',
                fontWeight: 600,
                '&:hover': {
                  background: 'rgba(255, 107, 107, 0.05)',
                  borderColor: '#ff6b6b',
                },
              }}
            >
              Clear All
            </Button>
          )}
        </Stack>

        {wishlist.length === 0 ? (
          <Box
            sx={{
              textAlign: 'center',
              py: 10,
            }}
          >
            <FavoriteIcon
              sx={{
                fontSize: '80px',
                color: '#ccc',
                mb: 2,
                opacity: 0.5,
              }}
            />
            <Typography variant="h5" sx={{ color: '#666', mb: 2, fontWeight: 600 }}>
              Your wishlist is empty
            </Typography>
            <Typography variant="body1" sx={{ color: '#999', mb: 4 }}>
              Add items to your wishlist to save them for later
            </Typography>
            <Button
              component={RouterLink}
              to="/menu"
              variant="contained"
              sx={{
                background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
                color: '#fff',
                fontWeight: 700,
                textTransform: 'capitalize',
                borderRadius: '25px',
                px: 4,
                py: 1.5,
              }}
            >
              Explore Menu
            </Button>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {wishlist.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: '16px',
                    boxShadow: '0 4px 15px rgba(29, 94, 63, 0.1)',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    border: '2px solid rgba(93, 217, 193, 0.2)',
                    '&:hover': {
                      boxShadow: '0 12px 30px rgba(29, 94, 63, 0.15)',
                      transform: 'translateY(-8px)',
                    },
                  }}
                >
                  <Box sx={{ position: 'relative', bgcolor: '#f5efe0' }}>
                    <CardMedia
                      component="img"
                      height="200"
                      image={item.image || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5Q0E0QUYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5Gb29kIEltYWdlPC90ZXh0Pgo8L3N2Zz4='}
                      alt={item.name}
                      sx={{
                        objectFit: 'cover',
                        bgcolor: '#f5efe0',
                      }}
                    />
                    <Chip
                      label={`Ksh ${item.price}`}
                      sx={{
                        position: 'absolute',
                        top: 10,
                        right: 10,
                        background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
                        color: '#fff',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                      }}
                    />
                  </Box>

                  <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: '#1d5e3f', mb: 0.5 }}>
                      {item.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666', mb: 2, flex: 1 }}>
                      {item.description || 'Delicious food item'}
                    </Typography>

                    {item.vendor && (
                      <Typography variant="caption" sx={{ color: '#5dd9c1', fontWeight: 600, mb: 2 }}>
                        By {item.vendor}
                      </Typography>
                    )}

                    <Stack direction="row" gap={1} sx={{ mt: 'auto' }}>
                      <Button
                        fullWidth
                        variant="contained"
                        startIcon={<CartIcon />}
                        onClick={() => addToCart(item)}
                        sx={{
                          background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)',
                          color: '#fff',
                          fontWeight: 700,
                          textTransform: 'capitalize',
                          borderRadius: '12px',
                          py: 1,
                          '&:hover': {
                            boxShadow: '0 8px 20px rgba(29, 94, 63, 0.3)',
                          },
                        }}
                      >
                        Add to Cart
                      </Button>
                      <IconButton
                        size="small"
                        onClick={() => removeFromWishlist(item.id)}
                        sx={{
                          color: '#ff6b6b',
                          border: '1px solid #ff6b6b',
                          borderRadius: '8px',
                          '&:hover': {
                            background: 'rgba(255, 107, 107, 0.05)',
                          },
                        }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Info Alert */}
        {wishlist.length > 0 && (
          <Alert
            severity="info"
            sx={{
              mt: 4,
              background: 'linear-gradient(135deg, rgba(93, 217, 193, 0.1) 0%, rgba(93, 217, 193, 0.05) 100%)',
              borderColor: '#5dd9c1',
              color: '#1d5e3f',
              borderRadius: '12px',
              '& .MuiAlert-icon': {
                color: '#5dd9c1',
              },
            }}
          >
            💡 Tip: Items in your wishlist are saved locally. Move them to your cart whenever you're ready to order!
          </Alert>
        )}
      </Container>

      <FooterMUI />
    </>
  );
}

export default WishlistPage;
