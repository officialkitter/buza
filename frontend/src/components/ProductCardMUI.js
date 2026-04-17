import React, { useState } from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  Rating,
  IconButton,
  Tooltip,
} from '@mui/material';
import { ShoppingCart as ShoppingCartIcon, Favorite as FavoriteIcon, FavoriteBorder as FavoriteBorderIcon } from '@mui/icons-material';

function ProductCardMUI({ product = {}, onAddToCart, onViewDetails }) {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid rgba(29, 94, 63, 0.08)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        backgroundColor: '#fff',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 20px 50px rgba(29, 94, 63, 0.15)',
          borderColor: 'rgba(93, 217, 193, 0.3)',
        },
      }}
    >
      {/* Image Container */}
      <Box 
        sx={{ 
          position: 'relative', 
          overflow: 'hidden', 
          height: 200,
          backgroundColor: '#f5efe0',
        }}
      >
        <CardMedia
          component="img"
          height="200"
          image={product.image || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5Q0E0QUYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD4KPC9zdmc+'}
          alt={product.name || 'Product image'}
          sx={{
            objectFit: 'cover',
            transition: 'transform 0.4s ease',
            '&:hover': { transform: 'scale(1.12)' },
          }}
        />
        
        {/* Badge */}
        {product.badge && (
          <Chip
            label={product.badge}
            sx={{
              position: 'absolute',
              top: 12,
              right: 12,
              background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
              color: '#fff',
              fontWeight: 700,
              fontSize: '0.75rem',
              textTransform: 'uppercase',
            }}
          />
        )}

        {/* Favorite Button */}
        <Tooltip title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
          <IconButton
            onClick={() => setIsFavorite(!isFavorite)}
            sx={{
              position: 'absolute',
              bottom: 10,
              right: 10,
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              transition: 'all 0.3s ease',
              '&:hover': {
                backgroundColor: '#fff',
                transform: 'scale(1.1)',
              },
            }}
          >
            {isFavorite ? (
              <FavoriteIcon sx={{ color: '#ff8c42' }} />
            ) : (
              <FavoriteBorderIcon sx={{ color: '#1d5e3f' }} />
            )}
          </IconButton>
        </Tooltip>
      </Box>

      {/* Content */}
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Typography
          variant="body2"
          sx={{
            color: '#5dd9c1',
            fontSize: '0.75rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            mb: 0.5,
          }}
        >
          Fresh & Ready
        </Typography>

        <Typography
          variant="h6"
          component="div"
          sx={{
            fontWeight: 700,
            color: '#1d5e3f',
            mb: 0.5,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            fontSize: '1.1rem',
          }}
        >
          {product.name || 'Untitled Product'}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: '#666',
            mb: 1.5,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            fontSize: '0.9rem',
            lineHeight: 1.4,
          }}
        >
          {product.description || ''}
        </Typography>

        {/* Rating */}
        {product.rating && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
            <Rating value={product.rating} readOnly size="small" sx={{ fontSize: '0.9rem' }} />
            <Typography variant="caption" sx={{ color: '#999', fontSize: '0.75rem' }}>
              ({product.reviews || 0})
            </Typography>
          </Box>
        )}

        {/* Price */}
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              color: '#1d5e3f',
              fontSize: '1.3rem',
            }}
          >
            Tsh {(product.price || 0).toLocaleString()}
          </Typography>
          {product.originalPrice && (
            <Typography
              variant="body2"
              sx={{
                textDecoration: 'line-through',
                color: '#ccc',
                fontSize: '0.85rem',
                fontWeight: 500,
              }}
            >
              Tsh {(product.originalPrice).toLocaleString()}
            </Typography>
          )}
        </Box>
      </CardContent>

      {/* Actions */}
      <CardActions sx={{ pt: 0, gap: 0.5, padding: '12px' }}>
        <Button
          fullWidth
          variant="contained"
          size="small"
          startIcon={<ShoppingCartIcon />}
          sx={{
            background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
            color: '#fff',
            fontWeight: 700,
            textTransform: 'uppercase',
            fontSize: '0.85rem',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 12px rgba(255, 140, 66, 0.2)',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: '0 8px 20px rgba(255, 140, 66, 0.4)',
            },
          }}
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
}

export default ProductCardMUI;
