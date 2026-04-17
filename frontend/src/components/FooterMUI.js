import React from 'react';
import { Box, Container, Grid, Typography, Link, Stack, Divider } from '@mui/material';
import { Phone as PhoneIcon, Email as EmailIcon, LocationOn as LocationIcon } from '@mui/icons-material';
import BuzaLogo from '../images/Buza Logo.png';

function FooterMUI() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)',
        color: '#fff',
        py: 6,
        mt: 8,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ mb: 4 }}>
          {/* Logo & About */}
          <Grid item xs={12} md={3}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Box
                component="img"
                src={BuzaLogo}
                alt="BUZA Logo"
                sx={{
                  height: '40px',
                  width: 'auto',
                  objectFit: 'contain',
                  marginRight: 1,
                }}
              />
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.9, lineHeight: 1.8 }}>
              Fast, fresh food delivery from trusted local vendors right to your campus.
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
              Quick Links
            </Typography>
            <Stack spacing={1}>
              <Link href="/" sx={{ color: '#fff', textDecoration: 'none', '&:hover': { color: '#ffc857' } }}>
                Home
              </Link>
              <Link href="/vendors" sx={{ color: '#fff', textDecoration: 'none', '&:hover': { color: '#ffc857' } }}>
                Vendors
              </Link>
              <Link href="/about" sx={{ color: '#fff', textDecoration: 'none', '&:hover': { color: '#ffc857' } }}>
                About Us
              </Link>
              <Link href="/contact" sx={{ color: '#fff', textDecoration: 'none', '&:hover': { color: '#ffc857' } }}>
                Contact
              </Link>
            </Stack>
          </Grid>

          {/* Support */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
              Support
            </Typography>
            <Stack spacing={1}>
              <Link href="#faq" sx={{ color: '#fff', textDecoration: 'none', '&:hover': { color: '#ffc857' } }}>
                FAQ
              </Link>
              <Link href="#privacy" sx={{ color: '#fff', textDecoration: 'none', '&:hover': { color: '#ffc857' } }}>
                Privacy Policy
              </Link>
              <Link href="#terms" sx={{ color: '#fff', textDecoration: 'none', '&:hover': { color: '#ffc857' } }}>
                Terms of Service
              </Link>
              <Link href="#feedback" sx={{ color: '#fff', textDecoration: 'none', '&:hover': { color: '#ffc857' } }}>
                Send Feedback
              </Link>
              <Link href="/admin" sx={{ color: '#ffc857', textDecoration: 'none', fontWeight: 600, '&:hover': { color: '#fff', textDecoration: 'underline' } }}>
                🔐 Admin Portal
              </Link>
            </Stack>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 2 }}>
              Contact Us
            </Typography>
            <Stack spacing={1.5}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PhoneIcon sx={{ fontSize: '1.2rem' }} />
                <Typography variant="body2">+255 123 456 789</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <EmailIcon sx={{ fontSize: '1.2rem' }} />
                <Typography variant="body2">support@buza.co.tz</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                <LocationIcon sx={{ fontSize: '1.2rem', mt: 0.3 }} />
                <Typography variant="body2">UDOM Campus, Iringa</Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, borderColor: 'rgba(255, 255, 255, 0.2)' }} />

        {/* Bottom */}
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            © {currentYear} BUZA - Campus Food Delivery. All rights reserved.
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.6, display: 'block', mt: 1 }}>
            Made with ❤️ for UDOM Students
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default FooterMUI;
