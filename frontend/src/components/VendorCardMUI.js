import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  Stack,
} from '@mui/material';
import { Schedule as TimeIcon, Star as StarIcon } from '@mui/icons-material';

function VendorCardMUI({ vendor, onViewMenu }) {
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
      <Box sx={{ position: 'relative', overflow: 'hidden', height: 200, backgroundColor: '#f5efe0' }}>
        <CardMedia
          component="img"
          height="200"
          image={vendor.image || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDMwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+Cjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5Q0E0QUYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5WZWRvciBJbWFnZTwvdGV4dD4KPC9zdmc+'}
          alt={vendor.name}
          sx={{
            objectFit: 'cover',
            transition: 'transform 0.4s ease',
            '&:hover': { transform: 'scale(1.12)' },
          }}
        />
        
        {/* Status Badge */}
        <Chip
          label={vendor.status === 'active' ? '🟢 Open' : '🔴 Closed'}
          sx={{
            position: 'absolute',
            top: 12,
            left: 12,
            background: vendor.status === 'active' 
              ? 'rgba(156, 209, 11, 0.9)'
              : 'rgba(255, 107, 107, 0.9)',
            color: '#fff',
            fontWeight: 700,
            fontSize: '0.75rem',
          }}
        />

        {/* Rating Badge */}
        {vendor.rating && (
          <Box
            sx={{
              position: 'absolute',
              bottom: 12,
              right: 12,
              background: 'linear-gradient(135deg, #ffc857 0%, #ff8c42 100%)',
              color: '#fff',
              px: 1.5,
              py: 0.5,
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              fontWeight: 700,
              fontSize: '0.85rem',
              boxShadow: '0 4px 12px rgba(255, 140, 66, 0.3)',
            }}
          >
            <StarIcon sx={{ fontSize: '0.9rem' }} />
            {vendor.rating}
          </Box>
        )}
      </Box>

      {/* Content */}
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Typography
          variant="h6"
          component="div"
          sx={{
            fontWeight: 700,
            color: '#1d5e3f',
            mb: 0.5,
            fontSize: '1.15rem',
          }}
        >
          {vendor.name}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: '#5dd9c1',
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            mb: 1,
          }}
        >
          {vendor.cuisine_type || 'Local Cuisines'}
        </Typography>

        {/* Info Stack */}
        <Stack spacing={0.8} sx={{ mb: 1.5 }}>
          {vendor.location && (
            <Typography variant="body2" sx={{ color: '#666', fontSize: '0.9rem' }}>
              📍 {vendor.location}
            </Typography>
          )}
          {vendor.delivery_time && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <TimeIcon sx={{ fontSize: '1rem', color: '#ff8c42' }} />
              <Typography variant="body2" sx={{ color: '#666', fontSize: '0.9rem' }}>
                {vendor.delivery_time} mins
              </Typography>
            </Box>
          )}
          {vendor.min_order && (
            <Typography variant="body2" sx={{ color: '#666', fontSize: '0.9rem' }}>
              💰 Min: Tsh {vendor.min_order.toLocaleString()}
            </Typography>
          )}
        </Stack>

        {/* Free Delivery Badge */}
        {vendor.free_delivery && (
          <Chip
            label="🚚 Free Delivery"
            size="small"
            sx={{
              backgroundColor: 'rgba(93, 217, 193, 0.15)',
              color: '#5dd9c1',
              fontWeight: 600,
              fontSize: '0.75rem',
            }}
          />
        )}
      </CardContent>

      {/* Actions */}
      <CardActions sx={{ pt: 0, gap: 1, padding: '12px' }}>
        <Button
          fullWidth
          variant="contained"
          size="small"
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
          onClick={() => onViewMenu && onViewMenu(vendor)}
        >
          View Menu
        </Button>
      </CardActions>
    </Card>
  );
}

export default VendorCardMUI;
