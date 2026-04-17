import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Stack,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  CheckCircle as CheckIcon,
  Rocket as RocketIcon,
  People as PeopleIcon,
  TrendingUp as TrendingIcon,
  LocalDining as FoodIcon,
  DeliveryDining as DeliveryIcon,
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';

function AboutPage() {
  const coreValues = [
    {
      title: 'Quality First',
      description: 'We never compromise on food quality and customer satisfaction',
    },
    {
      title: 'Supporting Local',
      description: 'Empowering local vendors and small businesses in our community',
    },
    {
      title: 'Innovation',
      description: 'Continuously improving technology for better user experience',
    },
    {
      title: 'Reliability',
      description: 'Consistent, on-time delivery and 24/7 customer support',
    },
  ];

  const teamMembers = [
    {
      name: 'Dr. Heavenligh Minja',
      role: 'Chief Executive Officer',
      bio: 'Visionary leader with 10+ years in food tech startups',
      image: '',
    },
    {
      name: 'Dr. Kitta Bajah',
      role: 'General Manager',
      bio: 'Oversees all business operations and strategic growth',
      image: '',
    },
    {
      name: 'Dr. David Mtaki',
      role: 'Operations Manager',
      bio: 'Ensures seamless delivery and logistics excellence',
      image: '',
    },
    {
      name: 'Dr. Malick Kahoza',
      role: 'Marketing Manager',
      bio: 'Drives brand growth and customer engagement',
      image: '',
    },
    {
      name: 'Dr. Raphael Ndendya',
      role: 'Vendor Relations',
      bio: 'Builds and maintains strong vendor partnerships',
      image: '',
    },
    {
      name: 'Dr. Abel Mwandambo',
      role: 'Customer Success',
      bio: 'Ensures every customer has an exceptional experience',
      image: '',
    },
  ];

  return (
    <>
      <HeaderMUI />

      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)',
          color: '#fff',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" sx={{ fontWeight: 900, mb: 2 }}>
            About BUZA
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.95, fontWeight: 300 }}>
            Transforming Campus Food Delivery with Quality, Speed & Innovation
          </Typography>
        </Container>
      </Box>

      {/* Quick Stats */}
      <Box sx={{ py: 6, bgcolor: '#f5efe0' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} textAlign="center">
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="h4" sx={{ fontWeight: 900, color: '#1d5e3f', mb: 1 }}>
                500+
              </Typography>
              <Typography variant="body2" sx={{ color: '#666', fontWeight: 600 }}>
                Active Vendors
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="h4" sx={{ fontWeight: 900, color: '#ff8c42', mb: 1 }}>
                50K+
              </Typography>
              <Typography variant="body2" sx={{ color: '#666', fontWeight: 600 }}>
                Happy Customers
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="h4" sx={{ fontWeight: 900, color: '#5dd9c1', mb: 1 }}>
                100K+
              </Typography>
              <Typography variant="body2" sx={{ color: '#666', fontWeight: 600 }}>
                Orders Delivered
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="h4" sx={{ fontWeight: 900, color: '#1d5e3f', mb: 1 }}>
                4.8★
              </Typography>
              <Typography variant="body2" sx={{ color: '#666', fontWeight: 600 }}>
                Customer Rating
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Mission & Vision - Centered Vertically */}
      <Box sx={{ py: 10, bgcolor: '#f9f9f9' }}>
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <RocketIcon sx={{ color: '#ff8c42', fontSize: { xs: 35, md: 45 }, mb: 3 }} />
            <Typography variant="h4" sx={{ fontWeight: 900, color: '#1d5e3f', mb: 3, fontSize: { xs: '1.6rem', md: '2rem' } }}>
              Our Mission
            </Typography>
            <Typography variant="body1" sx={{ fontSize: { xs: '0.9rem', md: '1.05rem' }, lineHeight: 1.8, color: '#333', maxWidth: '650px', mx: 'auto' }}>
              To revolutionize campus food delivery by seamlessly connecting hungry students with their favorite local
              vendors, delivering hot, fresh meals in minutes while supporting local businesses and entrepreneurs.
            </Typography>
          </Box>

          <Divider sx={{ my: 4, bgcolor: 'rgba(29, 94, 63, 0.15)' }} />

          <Box sx={{ textAlign: 'center' }}>
            <TrendingIcon sx={{ color: '#5dd9c1', fontSize: { xs: 35, md: 45 }, mb: 3 }} />
            <Typography variant="h4" sx={{ fontWeight: 900, color: '#1d5e3f', mb: 3, fontSize: { xs: '1.6rem', md: '2rem' } }}>
              Our Vision
            </Typography>
            <Typography variant="body1" sx={{ fontSize: { xs: '0.9rem', md: '1.05rem' }, lineHeight: 1.8, color: '#333', maxWidth: '650px', mx: 'auto' }}>
              To become the leading campus food delivery platform across East Africa, recognized for operational
              excellence, vendor satisfaction, customer delight, and positive community impact.
            </Typography>
          </Box>
        </Container>
      </Box>

      <Divider sx={{ my: 2, borderColor: 'rgba(29, 94, 63, 0.1)' }} />

      {/* Core Values */}
      <Box sx={{ py: 10, bgcolor: '#f0f0f0' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 6, textAlign: 'center', color: '#1d5e3f' }}>
            Core Values
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: { xs: 2, md: 4 }, px: { xs: 1, md: 2 } }}>
            {coreValues.map((value, index) => (
              <Box key={index} sx={{ flex: { xs: '1 1 100%', sm: '1 1 calc(50% - 8px)', md: '1 1 calc(50% - 16px)', lg: '400px' }, display: 'flex' }}>
                <Box
                  sx={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    p: { xs: 2.5, md: 3 },
                    background: 'linear-gradient(135deg, #fff 0%, #f5efe0 100%)',
                    borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                    boxShadow: '0 4px 15px rgba(29, 94, 63, 0.12)',
                    border: '2px solid rgba(29, 94, 63, 0.08)',
                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    position: 'relative',
                    minHeight: { xs: '200px', md: '220px' },
                    '&:hover': {
                      boxShadow: '0 12px 35px rgba(29, 94, 63, 0.2)',
                      transform: 'translateY(-8px) scale(1.05)',
                      borderColor: 'rgba(29, 94, 63, 0.15)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: { xs: 50, md: 60 },
                      height: { xs: 50, md: 60 },
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
                      color: '#fff',
                      mb: 2,
                      boxShadow: '0 4px 12px rgba(255, 140, 66, 0.3)',
                    }}
                  >
                    <CheckIcon sx={{ fontSize: { xs: 28, md: 32 } }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 900, color: '#1d5e3f', mb: 1.5, fontSize: { xs: '1rem', md: '1.1rem' } }}>
                    {value.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.6, fontSize: { xs: '0.85rem', md: '0.9rem' } }}>
                    {value.description}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Why Choose Us */}
      <Box sx={{ py: 10 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 2, textAlign: 'center', color: '#1d5e3f' }}>
            Why Choose BUZA?
          </Typography>
          <Typography
            variant="body1"
            sx={{ textAlign: 'center', color: '#666', mb: 6, maxWidth: 600, mx: 'auto' }}
          >
            We understand what campus students need. Fast, affordable, and reliable food delivery.
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Box textAlign="center">
                <FoodIcon sx={{ color: '#ff8c42', fontSize: 50, mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#1d5e3f', mb: 1 }}>
                  Quality Meals
                </Typography>
                <Typography variant="body2" sx={{ color: '#666' }}>
                  Curated selection of fresh, delicious meals from trusted vendors
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box textAlign="center">
                <DeliveryIcon sx={{ color: '#5dd9c1', fontSize: 50, mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#1d5e3f', mb: 1 }}>
                  Fast Delivery
                </Typography>
                <Typography variant="body2" sx={{ color: '#666' }}>
                  30-minute delivery guarantee to your campus location
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box textAlign="center">
                <PeopleIcon sx={{ color: '#1d5e3f', fontSize: 50, mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#1d5e3f', mb: 1 }}>
                  24/7 Support
                </Typography>
                <Typography variant="body2" sx={{ color: '#666' }}>
                  Dedicated customer support team always ready to help
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Divider sx={{ my: 2, borderColor: 'rgba(29, 94, 63, 0.1)' }} />

      {/* Leadership Team - Fully Circular Layout */}
      <Box sx={{ py: 10, bgcolor: '#f5efe0' }}>
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 2, textAlign: 'center', color: '#1d5e3f' }}>
            Leadership Team
          </Typography>
          <Typography
            variant="body1"
            sx={{ textAlign: 'center', color: '#666', mb: 6, maxWidth: 600, mx: 'auto', fontWeight: 500, fontSize: { xs: '0.95rem', md: '1rem' } }}
          >
            Experienced professionals dedicated to delivering excellence
          </Typography>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: { xs: 2.5, sm: 3, md: 4 }, px: { xs: 1, sm: 2 } }}>
            {teamMembers.map((member, index) => (
              <Box
                key={index}
                sx={{
                  width: { xs: '100%', sm: 'calc(50% - 6px)', md: 'calc(33.333% - 10px)', lg: '200px' },
                  aspectRatio: '1/1',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)',
                  boxShadow: '0 8px 25px rgba(29, 94, 63, 0.15)',
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  position: 'relative',
                  overflow: 'hidden',
                  p: 2,
                  cursor: 'pointer',
                  '&:hover': {
                    boxShadow: '0 16px 45px rgba(29, 94, 63, 0.3)',
                    transform: 'scale(1.1) translateY(-8px)',
                    '& .member-avatar': {
                      transform: 'scale(1.15)',
                    },
                    '& .member-details': {
                      opacity: 1,
                      transform: 'translateY(0)',
                    },
                  },
                }}
              >
                <Avatar
                  src={member.image}
                  alt={member.name}
                  className="member-avatar"
                  sx={{
                    width: { xs: 80, sm: 90, md: 110 },
                    height: { xs: 80, sm: 90, md: 110 },
                    border: '3px solid #fff',
                    transition: 'all 0.4s ease',
                    mb: 1,
                  }}
                />
                
                {/* Show name on desktop */}
                <Box sx={{ display: { xs: 'none', md: 'block' }, color: '#fff', zIndex: 2 }}>
                  <Typography variant="body2" sx={{ fontWeight: 900, fontSize: '0.9rem', mb: 0.5 }}>
                    {member.name}
                  </Typography>
                  <Typography variant="caption" sx={{ fontSize: '0.7rem', opacity: 0.9 }}>
                    {member.role}
                  </Typography>
                </Box>

                {/* Hover details overlay */}
                <Box
                  className="member-details"
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 2,
                    background: 'linear-gradient(135deg, rgba(0,0,0,0.75) 0%, rgba(29, 94, 63, 0.85) 100%)',
                    color: '#fff',
                    opacity: { xs: 0, md: 0 },
                    transform: { xs: 'translateY(0)', md: 'translateY(20px)' },
                    transition: 'all 0.4s ease',
                    textAlign: 'center',
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 900, fontSize: { xs: '0.8rem', md: '0.85rem' }, mb: 1 }}>
                    {member.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      fontSize: { xs: '0.65rem', md: '0.7rem' },
                      background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
                      px: 1.5,
                      py: 0.5,
                      borderRadius: '12px',
                      fontWeight: 700,
                      color: '#fff',
                      mb: 1,
                    }}
                  >
                    {member.role}
                  </Typography>
                  <Typography variant="caption" sx={{ fontSize: { xs: '0.65rem', md: '0.7rem' }, opacity: 0.95, lineHeight: 1.4 }}>
                    {member.bio}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Company Journey */}
      <Box sx={{ py: 10 }}>
        <Container maxWidth="md">
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 6, textAlign: 'center', color: '#1d5e3f' }}>
            Our Journey
          </Typography>

          <List sx={{ '& .MuiListItem-root': { mb: 2 } }}>
            <ListItem>
              <ListItemIcon>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)',
                    color: '#fff',
                    fontWeight: 800,
                  }}
                >
                  1
                </Box>
              </ListItemIcon>
              <ListItemText
                primary="2022 - Founded BUZA"
                secondary="Started with a vision to solve campus food delivery challenges with just 10 vendors"
                primaryTypographyProps={{ fontWeight: 800, color: '#1d5e3f' }}
                secondaryTypographyProps={{ color: '#666' }}
              />
            </ListItem>

            <ListItem>
              <ListItemIcon>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
                    color: '#fff',
                    fontWeight: 800,
                  }}
                >
                  2
                </Box>
              </ListItemIcon>
              <ListItemText
                primary="2023 - Rapid Growth"
                secondary="Expanded to 200+ vendors and processed 25,000+ orders across campus"
                primaryTypographyProps={{ fontWeight: 800, color: '#1d5e3f' }}
                secondaryTypographyProps={{ color: '#666' }}
              />
            </ListItem>

            <ListItem>
              <ListItemIcon>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #5dd9c1 0%, #4ba39c 100%)',
                    color: '#fff',
                    fontWeight: 800,
                  }}
                >
                  3
                </Box>
              </ListItemIcon>
              <ListItemText
                primary="2024 - Excellence Achieved"
                secondary="500+ vendors, 50K+ customers, 100K+ deliveries with 4.8★ rating"
                primaryTypographyProps={{ fontWeight: 800, color: '#1d5e3f' }}
                secondaryTypographyProps={{ color: '#666' }}
              />
            </ListItem>

            <ListItem>
              <ListItemIcon>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)',
                    color: '#fff',
                    fontWeight: 800,
                  }}
                >
                  4
                </Box>
              </ListItemIcon>
              <ListItemText
                primary="2025-2026 - Expanding Horizons"
                secondary="Plans to expand across East Africa and launch premium delivery options"
                primaryTypographyProps={{ fontWeight: 800, color: '#1d5e3f' }}
                secondaryTypographyProps={{ color: '#666' }}
              />
            </ListItem>
          </List>
        </Container>
      </Box>

      {/* Call to Action */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)',
          color: '#fff',
          py: 8,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
            Ready to Experience BUZA?
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, opacity: 0.95, fontSize: '1.05rem' }}>
            Join thousands of satisfied customers enjoying fast, fresh, and affordable food delivery
          </Typography>
          <Stack direction={{ xs: 'column', md: 'row' }} gap={2} justifyContent="center">
            <Button
              component={RouterLink}
              to="/login"
              variant="contained"
              sx={{
                background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
                color: '#fff',
                fontWeight: 700,
                px: 4,
                py: 1.5,
                borderRadius: '8px',
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: '0 8px 25px rgba(255, 140, 66, 0.4)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              Order Now
            </Button>
            <Button
              component={RouterLink}
              to="/vendors"
              variant="outlined"
              sx={{
                color: '#fff',
                borderColor: '#fff',
                fontWeight: 700,
                px: 4,
                py: 1.5,
                borderRadius: '8px',
                border: '2px solid #fff',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'rgba(255,255,255,0.1)',
                  borderColor: '#fff',
                },
              }}
            >
              Explore Vendors
            </Button>
          </Stack>
        </Container>
      </Box>

      <FooterMUI />
    </>
  );
}

export default AboutPage;
