import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Stepper,
  Step,
  StepLabel,
  Chip,
  Stack,
  Paper,
  Divider,
  IconButton,
} from '@mui/material';
import {
  LocalShipping as DeliveryIcon,
  CheckCircle as CheckIcon,
  AccessTime as PendingIcon,
  Call as CallIcon,
  Chat as ChatIcon,
  LocationOn as LocationIcon,
} from '@mui/icons-material';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import { apiClient } from '../services/api';

function OrderTrackingPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [vendor, setVendor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeStep, setActiveStep] = useState(0);
  const [notification, setNotification] = useState({ type: '', message: '' });

  const steps = ['Order Placed', 'Preparing', 'Ready', 'Out for Delivery', 'Delivered'];

  // Status mapping
  const statusMap = {
    pending: 0,
    preparing: 1,
    ready: 2,
    delivering: 3,
    delivered: 4,
  };

  useEffect(() => {
    fetchOrderDetails();
    // Poll for updates every 10 seconds
    const interval = setInterval(fetchOrderDetails, 10000);
    return () => clearInterval(interval);
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      const response = await apiClient.get(`/orders/${orderId}`);
      const orderData = response.data.data;
      setOrder(orderData);

      // Set active step based on status
      const step = statusMap[orderData.status] || 0;
      setActiveStep(step);

      // Fetch vendor details
      if (orderData.vendor_id) {
        try {
          const vendorRes = await apiClient.get(`/vendors/${orderData.vendor_id}`);
          setVendor(vendorRes.data.data);
        } catch (error) {
          console.log('Could not fetch vendor details');
        }
      }
    } catch (error) {
      console.error('Error fetching order:', error);
      showNotificationMessage('error', 'Failed to load order details');
    } finally {
      setLoading(false);
    }
  };

  const showNotificationMessage = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification({ type: '', message: '' }), 3000);
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'warning',
      preparing: 'info',
      ready: 'info',
      delivering: 'primary',
      delivered: 'success',
      cancelled: 'error',
    };
    return colors[status] || 'default';
  };

  const getStatusMessage = (status) => {
    const messages = {
      pending: 'Your order is being confirmed',
      preparing: 'Your food is being prepared',
      ready: 'Your order is ready for delivery',
      delivering: 'Your order is on the way',
      delivered: 'Your order has been delivered',
      cancelled: 'Your order has been cancelled',
    };
    return messages[status] || 'Order status unknown';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <CheckIcon color="success" />;
      case 'delivering':
        return <DeliveryIcon color="primary" />;
      case 'pending':
        return <PendingIcon color="warning" />;
      default:
        return <PendingIcon />;
    }
  };

  if (loading) {
    return (
      <>
        <HeaderMUI />
        <Container sx={{ py: 4, textAlign: 'center' }}>
          <Typography>Loading order details...</Typography>
        </Container>
        <FooterMUI />
      </>
    );
  }

  if (!order) {
    return (
      <>
        <HeaderMUI />
        <Container sx={{ py: 4, textAlign: 'center' }}>
          <Typography color="error">Order not found</Typography>
          <Button onClick={() => navigate('/account')} sx={{ mt: 2 }}>
            Back to Orders
          </Button>
        </Container>
        <FooterMUI />
      </>
    );
  }

  const estimatedDeliveryTime = order.delivery_time || '10:00';
  const totalItems = order.order_items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <>
      <HeaderMUI />
      <Container maxWidth="md" sx={{ py: 4 }}>
        {/* Order Header */}
        <Paper
          sx={{
            p: 3,
            backgroundColor: 'linear-gradient(135deg, #1d5e3f 0%, #2d7e4f 100%)',
            color: 'white',
            borderRadius: '12px',
            mb: 4,
          }}
        >
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" gutterBottom>
                Order Number
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                {order.order_number}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" gutterBottom>
                Status
              </Typography>
              <Chip
                label={order.status?.toUpperCase() || 'PENDING'}
                color={getStatusColor(order.status)}
                size="small"
                sx={{
                  backgroundColor: 'rgba(255,255,255,0.3)',
                  color: 'white',
                  fontWeight: 'bold',
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle2" gutterBottom>
                Order Date
              </Typography>
              <Typography variant="body2">
                {new Date(order.created_at).toLocaleString()}
              </Typography>
            </Grid>
          </Grid>
        </Paper>

        {/* Status Timeline */}
        <Card sx={{ mb: 4, p: 3 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
            Delivery Status
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
            {getStatusMessage(order.status)}
          </Typography>

          <Stepper
            activeStep={activeStep}
            sx={{
              '& .MuiStepLabel-label': {
                fontSize: '0.875rem',
              },
            }}
          >
            {steps.map((label, index) => (
              <Step key={label} completed={activeStep > index}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {/* Estimated Time */}
          {order.status !== 'delivered' && (
            <Box
              sx={{
                pt: 3,
                p: 2,
                backgroundColor: '#f5efe0',
                borderRadius: '8px',
                border: '2px solid #1d5e3f',
                mt: 3,
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                ⏱️ Estimated Delivery Time
              </Typography>
              <Typography variant="h6" sx={{ color: '#1d5e3f' }}>
                {estimatedDeliveryTime}
              </Typography>
            </Box>
          )}
        </Card>

        {/* Order Items */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Order Items ({totalItems})
            </Typography>
            <Divider sx={{ my: 2 }} />

            <Stack spacing={2}>
              {order.order_items?.map((item, index) => (
                <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                      {item.menu_item_id || 'Item'}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      Qty: {item.quantity}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    TZS {(item.subtotal || item.unit_price * item.quantity).toLocaleString()}
                  </Typography>
                </Box>
              ))}
            </Stack>

            <Divider sx={{ my: 3 }} />

            {/* Totals */}
            <Stack spacing={1}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2">Subtotal</Typography>
                <Typography variant="body2">TZS {(order.total_amount - (order.delivery_charge || 0)).toLocaleString()}</Typography>
              </Box>
              {order.delivery_charge > 0 && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Delivery Fee</Typography>
                  <Typography variant="body2">TZS {order.delivery_charge.toLocaleString()}</Typography>
                </Box>
              )}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 1, borderTop: '1px solid #ddd' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  Total
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1d5e3f' }}>
                  TZS {order.total_amount?.toLocaleString() || 0}
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        {/* Vendor & Delivery Info */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {/* Vendor Info */}
          {vendor && (
            <Grid item xs={12} sm={6}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Restaurant
                  </Typography>
                  <Divider sx={{ my: 2 }} />

                  <Typography variant="body2" sx={{ mb: 2, fontWeight: 'bold' }}>
                    {vendor.name}
                  </Typography>

                  {vendor.location && (
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 2 }}>
                      <LocationIcon fontSize="small" sx={{ mt: 0.5 }} />
                      <Typography variant="body2">{vendor.location}</Typography>
                    </Box>
                  )}

                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<CallIcon />}
                    fullWidth
                    sx={{ mb: 1 }}
                    onClick={() => {
                      if (vendor.phone) {
                        window.location.href = `tel:${vendor.phone}`;
                      }
                    }}
                  >
                    Call Restaurant
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<ChatIcon />}
                    fullWidth
                  >
                    Chat
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          )}

          {/* Delivery Info */}
          <Grid item xs={12} sm={6}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Delivery
                </Typography>
                <Divider sx={{ my: 2 }} />

                <Stack spacing={2}>
                  <Box>
                    <Typography variant="caption" color="textSecondary">
                      Delivery Location
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                      {order.delivery_location || 'Not specified'}
                    </Typography>
                  </Box>

                  {order.notes && (
                    <Box>
                      <Typography variant="caption" color="textSecondary">
                        Special Instructions
                      </Typography>
                      <Typography variant="body2">
                        {order.notes}
                      </Typography>
                    </Box>
                  )}

                  {order.status === 'delivering' && (
                    <Paper
                      sx={{
                        p: 2,
                        backgroundColor: '#e3f2fd',
                        border: '1px solid #2196f3',
                        borderRadius: '8px',
                      }}
                    >
                      <Typography variant="caption" color="primary" sx={{ fontWeight: 'bold' }}>
                        📍 Your order is on the way
                      </Typography>
                    </Paper>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Payment Info */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="body2" color="textSecondary">
                  Payment Method
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                  {order.payment_method?.toUpperCase() || 'PAYMENT INSTRUCTIONS'}
                </Typography>
              </Box>
              <Chip
                label={order.payment_status?.toUpperCase() || 'PENDING'}
                color={order.payment_status === 'paid' ? 'success' : 'warning'}
              />
            </Box>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
          <Button
            variant="outlined"
            fullWidth
            onClick={() => navigate('/account')}
          >
            Back to Orders
          </Button>
          
          {order.status !== 'delivered' && order.status !== 'cancelled' && (
            <Button
              variant="contained"
              color="error"
              fullWidth
              onClick={() => {
                if (window.confirm('Are you sure you want to cancel this order?')) {
                  showNotificationMessage('info', 'Order cancellation requested');
                }
              }}
            >
              Cancel Order
            </Button>
          )}
        </Stack>

        {/* Notification */}
        {notification.message && (
          <Box
            sx={{
              position: 'fixed',
              bottom: 20,
              right: 20,
              backgroundColor: notification.type === 'success' ? '#4caf50' : notification.type === 'error' ? '#f44336' : '#2196f3',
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

export default OrderTrackingPage;
