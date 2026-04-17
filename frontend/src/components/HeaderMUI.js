import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Container,
  MenuItem,
  IconButton,
  Drawer,
  Badge,
  Avatar,
  Menu,
} from '@mui/material';
import { Menu as MenuIcon, Close as CloseIcon, ShoppingCart as CartIcon, Favorite as FavoriteIcon } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import BuzaLogo from '../images/Buza Logo.png';

function HeaderMUI() {
  const { isAuthenticated, user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const menuItems = [
    { label: 'Home', path: '/' },
    { label: 'Vendors', path: '/vendors' },
    { label: 'Menu', path: '/menu' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  // Get cart count
  const cartCount = JSON.parse(localStorage.getItem('buza_cart') || '[]').length;

  return (
    <>
      <AppBar 
        position="sticky" 
        elevation={0}
        sx={{ 
          background: '#fff',
          boxShadow: '0 2px 12px rgba(29, 94, 63, 0.08)',
          borderBottom: '1px solid rgba(29, 94, 63, 0.1)',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ display: 'flex', justifyContent: 'space-between', py: 1.2 }}>
            {/* Logo */}
            <RouterLink to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', marginRight: '40px' }}>
              <Box
                component="img"
                src={BuzaLogo}
                alt="BUZA Logo"
                sx={{
                  height: '50px',
                  width: 'auto',
                  objectFit: 'contain',
                  transition: 'transform 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.08)',
                  },
                }}
              />
            </RouterLink>

            {/* Desktop Menu */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3, flex: 1 }}>
              {menuItems.map((item) => (
                <Button
                  key={item.path}
                  component={RouterLink}
                  to={item.path}
                  sx={{
                    color: '#1d5e3f',
                    textTransform: 'capitalize',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    position: 'relative',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: '-4px',
                      left: 0,
                      width: 0,
                      height: '3px',
                      background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
                      transition: 'width 0.3s ease',
                      borderRadius: '2px',
                    },
                    '&:hover': { 
                      color: '#ff8c42',
                      '&::after': {
                        width: '100%',
                      }
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>

            {/* Right Side */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2, alignItems: 'center' }}>
              {isAuthenticated ? (
                <>
                  {/* Cart Icon */}
                  <IconButton
                    component={RouterLink}
                    to="/cart"
                    sx={{
                      position: 'relative',
                      color: '#1d5e3f',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        color: '#ff8c42',
                        transform: 'scale(1.1)',
                      },
                    }}
                  >
                    <Badge badgeContent={cartCount} color="warning" overlap="circular">
                      <CartIcon />
                    </Badge>
                  </IconButton>

                  {/* Wishlist Icon */}
                  <IconButton
                    component={RouterLink}
                    to="/wishlist"
                    sx={{
                      color: '#1d5e3f',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        color: '#ff8c42',
                        transform: 'scale(1.1)',
                      },
                    }}
                  >
                    <FavoriteIcon />
                  </IconButton>

                  {/* User Menu */}
                  <IconButton
                    onClick={(e) => setAnchorEl(e.currentTarget)}
                    sx={{
                      color: '#1d5e3f',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        color: '#ff8c42',
                      },
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
                        fontSize: '0.9rem',
                        fontWeight: 700,
                      }}
                    >
                      {user?.first_name?.[0]?.toUpperCase() || 'U'}
                    </Avatar>
                  </IconButton>
                  <Menu
                    anchorEl={anchorEl}
                    open={!!anchorEl}
                    onClose={() => setAnchorEl(null)}
                  >
                    <MenuItem component={RouterLink} to="/account" onClick={() => setAnchorEl(null)}>
                      My Account
                    </MenuItem>
                    <MenuItem component={RouterLink} to="/account" onClick={() => setAnchorEl(null)}>
                      My Orders
                    </MenuItem>
                    <MenuItem onClick={() => { logout(); setAnchorEl(null); }}>
                      Logout
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <Button
                  component={RouterLink}
                  to="/login"
                  variant="contained"
                  sx={{
                    background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
                    color: '#fff',
                    fontWeight: 700,
                    textTransform: 'capitalize',
                    borderRadius: '25px',
                    px: 3,
                    py: 1,
                    boxShadow: '0 4px 15px rgba(255, 140, 66, 0.3)',
                    transition: 'all 0.3s ease',
                    '&:hover': { 
                      boxShadow: '0 8px 25px rgba(255, 140, 66, 0.5)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  Login
                </Button>
              )}
            </Box>

            {/* Mobile Menu Button */}
            <IconButton
              sx={{ display: { xs: 'flex', md: 'none' }, color: '#1d5e3f' }}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="top"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{ display: { xs: 'flex', md: 'none' } }}
      >
        <Box sx={{ p: 2, width: '100%' }}>
          {menuItems.map((item) => (
            <MenuItem
              key={item.path}
              component={RouterLink}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              sx={{ color: '#1d5e3f', py: 1.5 }}
            >
              {item.label}
            </MenuItem>
          ))}
          {isAuthenticated && (
            <>
              <MenuItem component={RouterLink} to="/cart" onClick={() => setMobileOpen(false)} sx={{ color: '#1d5e3f', py: 1.5 }}>
                🛒 Cart ({cartCount})
              </MenuItem>
              <MenuItem component={RouterLink} to="/wishlist" onClick={() => setMobileOpen(false)} sx={{ color: '#1d5e3f', py: 1.5 }}>
                ❤️ Wishlist
              </MenuItem>
              <MenuItem component={RouterLink} to="/account" onClick={() => setMobileOpen(false)} sx={{ color: '#1d5e3f', py: 1.5 }}>
                My Account
              </MenuItem>
              <MenuItem onClick={() => { logout(); setMobileOpen(false); }} sx={{ color: '#ff8c42', py: 1.5 }}>
                Logout
              </MenuItem>
            </>
          )}
          {!isAuthenticated && (
            <MenuItem component={RouterLink} to="/login" onClick={() => setMobileOpen(false)} sx={{ color: '#1d5e3f', py: 1.5 }}>
              Login
            </MenuItem>
          )}
        </Box>
      </Drawer>
    </>
  );
}

export default HeaderMUI;
