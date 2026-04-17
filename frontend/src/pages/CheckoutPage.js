import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  Stack,
  Divider,
  Chip,
  Alert,
  Stepper,
  Step,
  StepLabel,
  CircularProgress,
} from '@mui/material';
import {
  CheckCircle as CheckIcon,
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import { useAuth } from '../context/AuthContext';

function CheckoutPage() {
  const { user } = useAuth();

  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const cart = JSON.parse(localStorage.getItem('buza_cart') || '[]');
  const [formData, setFormData] = useState({
    fullName: user?.first_name ? `${user.first_name} ${user.last_name || ''}` : '',
    email: user?.email || '',
    phone: user?.phone || '',
    location: '',
    deliveryNotes: '',
    paymentMethod: 'mpesa',
  });

  const subtotal = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  const deliveryFee = 50;
  const total = subtotal + deliveryFee;

  const steps = ['Review Cart', 'Delivery Info', 'Payment', 'Confirmation'];

  const paymentMethods = [
    { value: 'mpesa', label: 'M-Pesa', icon: '📱', color: '#19aa59' },
    { value: 'tigo', label: 'Tigo Pesa', icon: '📱', color: '#f39200' },
    { value: 'airtel', label: 'Airtel Money', icon: '📱', color: '#e20613' },
    { value: 'halopesa', label: 'HaloPesa', icon: '💳', color: '#00aced8' },
    { value: 'cash', label: 'Cash on Delivery', icon: '💵', color: '#228b22' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContinue = () => {
    if (activeStep === 1) {
      if (!formData.location.trim()) {
        alert('Please enter delivery location');
        return;
      }
    }
    if (activeStep < steps.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      // Create order object
      const order = {
        id: `ORD-${Date.now()}`,
        items: cart,
        subtotal,
        deliveryFee,
        total,
        customer: formData,
        paymentMethod: formData.paymentMethod,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };

      // Save order to localStorage
      const orders = JSON.parse(localStorage.getItem('buza_orders') || '[]');
      orders.push(order);
      localStorage.setItem('buza_orders', JSON.stringify(orders));

      // Clear cart
      localStorage.removeItem('buza_cart');
      setOrderPlaced(true);
      setActiveStep(3);
    } catch (error) {
      console.error('Order placement failed:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <>
        <HeaderMUI />
        <Container maxWidth="md" sx={{ py: 10, textAlign: 'center' }}>
          <Typography variant="h4" sx={{ color: '#666', mb: 2 }}>
            Your cart is empty
          </Typography>
          <Button
            component={RouterLink}
            to="/menu"
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
              color: '#fff',
              fontWeight: 700,
              borderRadius: '25px',
              px: 4,
              py: 1.5,
            }}
          >
            Continue Shopping
          </Button>
        </Container>
        <FooterMUI />
      </>
    );
  }

  if (orderPlaced) {
    return (
      <>
        <HeaderMUI />
        <Container maxWidth="md" sx={{ py: 10, textAlign: 'center' }}>
          <CheckIcon
            sx={{
              fontSize: 120,
              color: '#28a745',
              mb: 2,
            }}
          />
          <Typography variant="h3" sx={{ fontWeight: 800, color: '#1d5e3f', mb: 2 }}>
            Order Placed Successfully!
          </Typography>
          <Typography variant="body1" sx={{ color: '#666', mb: 4, fontSize: '1.1rem' }}>
            Thank you for your order. You will receive a confirmation message shortly.
          </Typography>

          <Card
            sx={{
              background: 'linear-gradient(135deg, #f5efe0 0%, #f0f0f0 100%)',
              borderRadius: '16px',
              mb: 4,
              p: 3,
            }}
          >
            <Typography variant="h6" sx={{ color: '#1d5e3f', fontWeight: 800, mb: 2 }}>
              Order Summary
            </Typography>
            <Stack spacing={2}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Items:</Typography>
                <Typography sx={{ fontWeight: 600 }}>Ksh {subtotal}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Delivery Fee:</Typography>
                <Typography sx={{ fontWeight: 600 }}>Ksh {deliveryFee}</Typography>
              </Box>
              <Divider />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 1 }}>
                <Typography sx={{ fontWeight: 700, fontSize: '1.1rem' }}>Total:</Typography>
                <Typography sx={{ fontWeight: 700, fontSize: '1.1rem', color: '#ff8c42' }}>
                  Ksh {total}
                </Typography>
              </Box>
            </Stack>
          </Card>

          <Stack direction={{ xs: 'column', md: 'row' }} gap={2}>
            <Button
              component={RouterLink}
              to="/account"
              fullWidth
              variant="contained"
              sx={{
                background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)',
                color: '#fff',
                fontWeight: 700,
                borderRadius: '12px',
                py: 1.5,
              }}
            >
              Track Order
            </Button>
            <Button
              component={RouterLink}
              to="/menu"
              fullWidth
              variant="outlined"
              sx={{
                color: '#1d5e3f',
                borderColor: '#1d5e3f',
                fontWeight: 700,
                borderRadius: '12px',
                py: 1.5,
                border: '2px solid #1d5e3f',
              }}
            >
              Order More
            </Button>
          </Stack>
        </Container>
        <FooterMUI />
      </>
    );
  }

  return (
    <>
      <HeaderMUI />

      <Container maxWidth="lg" sx={{ py: 5 }}>
        {/* Stepper */}
        <Stepper activeStep={activeStep} sx={{ mb: 5 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Grid container spacing={4}>
          {/* Left Column - Main Form */}
          <Grid item xs={12} md={8}>
            {/* Step 0: Review Cart */}
            {activeStep === 0 && (
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#1d5e3f', mb: 3 }}>
                  Review Your Order
                </Typography>
                <Stack spacing={2}>
                  {cart.map((item) => (
                    <Card key={item.id} sx={{ borderRadius: '12px' }}>
                      <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: 700, color: '#1d5e3f' }}>
                            {item.name}
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#666' }}>
                            Qty: {item.quantity || 1}
                          </Typography>
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#ff8c42' }}>
                          Ksh {item.price * (item.quantity || 1)}
                        </Typography>
                      </CardContent>
                    </Card>
                  ))}
                </Stack>
              </Box>
            )}

            {/* Step 1: Delivery Info */}
            {activeStep === 1 && (
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#1d5e3f', mb: 3 }}>
                  Delivery Information
                </Typography>
                <Stack spacing={3}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                      },
                    }}
                  />
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                      },
                    }}
                  />
                  <TextField
                    fullWidth
                    label="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    variant="outlined"
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                      },
                    }}
                  />
                  <TextField
                    fullWidth
                    label="Delivery Location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., UDOM Campus, Block A1"
                    variant="outlined"
                    multiline
                    rows={2}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                      },
                    }}
                  />
                  <TextField
                    fullWidth
                    label="Delivery Notes (Optional)"
                    name="deliveryNotes"
                    value={formData.deliveryNotes}
                    onChange={handleInputChange}
                    placeholder="Any special instructions..."
                    variant="outlined"
                    multiline
                    rows={2}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                      },
                    }}
                  />
                </Stack>
              </Box>
            )}

            {/* Step 2: Payment Method */}
            {activeStep === 2 && (
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#1d5e3f', mb: 3 }}>
                  Select Payment Method
                </Typography>
                <RadioGroup value={formData.paymentMethod} onChange={handleInputChange} name="paymentMethod">
                  <Stack spacing={2}>
                    {paymentMethods.map((method) => (
                      <Card
                        key={method.value}
                        sx={{
                          borderRadius: '12px',
                          border:
                            formData.paymentMethod === method.value
                              ? '2px solid #ff8c42'
                              : '1px solid #ddd',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            boxShadow: '0 4px 15px rgba(29, 94, 63, 0.1)',
                          },
                        }}
                      >
                        <CardContent>
                          <FormControlLabel
                            value={method.value}
                            control={<Radio />}
                            label={
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Typography sx={{ fontSize: '1.5rem' }}>{method.icon}</Typography>
                                <Typography sx={{ fontWeight: 700, color: '#1d5e3f' }}>
                                  {method.label}
                                </Typography>
                              </Box>
                            }
                            sx={{ width: '100%', m: 0 }}
                          />
                        </CardContent>
                      </Card>
                    ))}
                  </Stack>
                </RadioGroup>
              </Box>
            )}

            {/* Step 3: Confirmation */}
            {activeStep === 3 && null}
          </Grid>

          {/* Right Column - Summary */}
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                borderRadius: '16px',
                boxShadow: '0 4px 20px rgba(29, 94, 63, 0.1)',
                sticky: true,
                top: 20,
                position: 'sticky',
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#1d5e3f', mb: 2 }}>
                  Order Summary
                </Typography>
                <Divider sx={{ mb: 2 }} />

                <Stack spacing={2} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography sx={{ color: '#666' }}>Subtotal:</Typography>
                    <Typography sx={{ fontWeight: 600 }}>Ksh {subtotal}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography sx={{ color: '#666' }}>Delivery Fee:</Typography>
                    <Chip label={`Ksh ${deliveryFee}`} color="success" variant="outlined" size="small" />
                  </Box>
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: '1.1rem' }}>Total Amount:</Typography>
                  <Typography sx={{ fontWeight: 700, fontSize: '1.1rem', color: '#ff8c42' }}>
                    Ksh {total}
                  </Typography>
                </Box>

                <Alert severity="info" sx={{ mb: 3, borderRadius: '12px' }}>
                  {activeStep === 2 ? '✓ All set! Ready to place your order.' : 'Fill in the required information to continue.'}
                </Alert>

                <Stack direction="row" gap={2}>
                  {activeStep > 0 && (
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={() => setActiveStep(activeStep - 1)}
                      sx={{
                        color: '#1d5e3f',
                        borderColor: '#1d5e3f',
                        fontWeight: 700,
                        borderRadius: '12px',
                        border: '2px solid #1d5e3f',
                      }}
                    >
                      Back
                    </Button>
                  )}

                  {activeStep < 2 && (
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={handleContinue}
                      sx={{
                        background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)',
                        color: '#fff',
                        fontWeight: 700,
                        borderRadius: '12px',
                        py: 1.5,
                      }}
                    >
                      Continue
                    </Button>
                  )}

                  {activeStep === 2 && (
                    <Button
                      fullWidth
                      variant="contained"
                      onClick={handlePlaceOrder}
                      disabled={loading}
                      sx={{
                        background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
                        color: '#fff',
                        fontWeight: 700,
                        borderRadius: '12px',
                        py: 1.5,
                      }}
                    >
                      {loading ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CircularProgress size={20} color="inherit" />
                          Placing Order...
                        </Box>
                      ) : (
                        'Place Order'
                      )}
                    </Button>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      <FooterMUI />
    </>
  );
}

export default CheckoutPage;
