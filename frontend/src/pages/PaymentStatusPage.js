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
  Chip,
  Stack,
  Paper,
  Divider,
  Alert,
  LinearProgress,
} from '@mui/material';
import {
  CheckCircle as CheckIcon,
  Clock as PendingIcon,
  Error as ErrorIcon,
  Download as DownloadIcon,
} from '@mui/icons-material';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import { apiClient } from '../services/api';

function PaymentStatusPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [notification, setNotification] = useState({ type: '', message: '' });

  useEffect(() => {
    fetchPaymentStatus();
  }, [orderId]);

  const fetchPaymentStatus = async () => {
    try {
      setRefreshing(true);
      const response = await apiClient.get(`/orders/${orderId}`);
      setOrder(response.data.data);
    } catch (error) {
      console.error('Error fetching payment status:', error);
      showNotificationMessage('error', 'Failed to load payment details');
    } finally {
      setRefreshing(false);
      setLoading(false);
    }
  };

  const showNotificationMessage = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification({ type: '', message: '' }), 3000);
  };

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case 'paid':
        return 'success';
      case 'pending':
        return 'warning';
      case 'failed':
        return 'error';
      default:
        return 'default';
    }
  };

  const getPaymentStatusIcon = (status) => {
    switch (status) {
      case 'paid':
        return <CheckIcon color="success" sx={{ fontSize: '3rem' }} />;
      case 'pending':
        return <PendingIcon color="warning" sx={{ fontSize: '3rem' }} />;
      case 'failed':
        return <ErrorIcon color="error" sx={{ fontSize: '3rem' }} />;
      default:
        return <PendingIcon sx={{ fontSize: '3rem' }} />;
    }
  };

  const getPaymentStatusMessage = (status) => {
    switch (status) {
      case 'paid':
        return {
          title: 'Payment Confirmed! ✓',
          description: 'Your payment has been successfully received.',
          color: '#4caf50',
        };
      case 'pending':
        return {
          title: 'Payment Pending',
          description: 'We are still waiting to receive your payment. Please complete the payment instructions.',
          color: '#ff9800',
        };
      case 'failed':
        return {
          title: 'Payment Failed',
          description: 'Your payment could not be processed. Please try again.',
          color: '#f44336',
        };
      default:
        return {
          title: 'Payment Status Unknown',
          description: 'Unable to determine payment status.',
          color: '#666',
        };
    }
  };

  if (loading) {
    return (
      <>
        <HeaderMUI />
        <Container sx={{ py: 4, textAlign: 'center' }}>
          <Typography>Loading payment details...</Typography>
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

  const paymentStatus = order.payment_status || 'pending';
  const statusInfo = getPaymentStatusMessage(paymentStatus);

  return (
    <>
      <HeaderMUI />
      <Container maxWidth="md" sx={{ py: 4 }}>
        {/* Payment Status Header */}
        <Paper
          sx={{
            p: 4,
            textAlign: 'center',
            backgroundColor: '#f9f9f9',
            borderRadius: '12px',
            mb: 4,
            border: `3px solid ${statusInfo.color}`,
          }}
        >
          <Box sx={{ mb: 3, display: 'flex', justifyContent: 'center' }}>
            {getPaymentStatusIcon(paymentStatus)}
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 'bold', color: statusInfo.color, mb: 2 }}>
            {statusInfo.title}
          </Typography>

          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
            {statusInfo.description}
          </Typography>

          <Chip
            label={paymentStatus.toUpperCase()}
            color={getPaymentStatusColor(paymentStatus)}
            size="medium"
            sx={{ fontWeight: 'bold' }}
          />
        </Paper>

        {/* Payment Details */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Payment Details
            </Typography>
            <Divider sx={{ my: 2 }} />

            <Grid container spacing={3}>
              {/* Order Number */}
              <Grid item xs={12} sm={6}>
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Order Number
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', mt: 0.5 }}>
                    {order.order_number}
                  </Typography>
                </Box>
              </Grid>

              {/* Payment Method */}
              <Grid item xs={12} sm={6}>
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Payment Method
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', mt: 0.5 }}>
                    {order.payment_method?.toUpperCase() || 'PAYMENT INSTRUCTIONS'}
                  </Typography>
                </Box>
              </Grid>

              {/* Amount */}
              <Grid item xs={12} sm={6}>
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Amount
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mt: 0.5, color: '#1d5e3f' }}>
                    TZS {order.total_amount?.toLocaleString() || 0}
                  </Typography>
                </Box>
              </Grid>

              {/* Transaction Reference */}
              <Grid item xs={12} sm={6}>
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Transaction Reference
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 'bold',
                      mt: 0.5,
                      fontFamily: 'monospace',
                      backgroundColor: '#f5f5f5',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      wordBreak: 'break-all',
                    }}
                  >
                    {order.transaction_reference || 'Not available'}
                  </Typography>
                </Box>
              </Grid>

              {/* Payment Date */}
              <Grid item xs={12} sm={6}>
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Order Date
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', mt: 0.5 }}>
                    {new Date(order.created_at).toLocaleString()}
                  </Typography>
                </Box>
              </Grid>

              {/* Status */}
              <Grid item xs={12} sm={6}>
                <Box>
                  <Typography variant="caption" color="textSecondary">
                    Payment Status
                  </Typography>
                  <Box sx={{ mt: 0.5 }}>
                    <Chip
                      label={paymentStatus.toUpperCase()}
                      color={getPaymentStatusColor(paymentStatus)}
                      size="small"
                    />
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Payment Instructions (if pending) */}
        {paymentStatus === 'pending' && (
          <Alert severity="warning" sx={{ mb: 4 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
              📋 Complete Payment Instructions Below
            </Typography>
            <Typography variant="body2">
              Please follow the payment instructions sent to your phone number. Once you complete
              the payment, it may take a few minutes to reflect in our system.
            </Typography>
          </Alert>
        )}

        {/* Order Summary */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Order Summary
            </Typography>
            <Divider sx={{ my: 2 }} />

            <Stack spacing={2}>
              {order.order_items?.map((item, index) => (
                <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                      Item {index + 1}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      Qty: {item.quantity}
                    </Typography>
                  </Box>
                  <Typography variant="body2">
                    TZS {(item.subtotal || item.unit_price * item.quantity).toLocaleString()}
                  </Typography>
                </Box>
              ))}
            </Stack>

            <Divider sx={{ my: 3 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="body2">Subtotal</Typography>
              <Typography variant="body2">
                TZS {(order.total_amount - (order.delivery_charge || 0)).toLocaleString()}
              </Typography>
            </Box>

            {order.delivery_charge > 0 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="body2">Delivery Fee</Typography>
                <Typography variant="body2">
                  TZS {order.delivery_charge.toLocaleString()}
                </Typography>
              </Box>
            )}

            <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 2, borderTop: '2px solid #ddd' }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Total
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1d5e3f' }}>
                TZS {order.total_amount?.toLocaleString() || 0}
              </Typography>
            </Box>
          </CardContent>
        </Card>

        {/* What Happens Next */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              ⏳ What Happens Next?
            </Typography>
            <Divider sx={{ my: 2 }} />

            <Stack spacing={2}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Typography sx={{ fontWeight: 'bold', color: '#1d5e3f' }}>1.</Typography>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    Payment Confirmation
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    {paymentStatus === 'paid'
                      ? 'Your payment has been confirmed. Our system has received your payment.'
                      : 'Once you complete the payment, we will verify it in our system.'}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Typography sx={{ fontWeight: 'bold', color: '#1d5e3f' }}>2.</Typography>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    Vendor Notification
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    The vendor will receive your order and start preparing your food.
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Typography sx={{ fontWeight: 'bold', color: '#1d5e3f' }}>3.</Typography>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    Order Preparation
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    Your food will be prepared fresh and packaged for delivery.
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Typography sx={{ fontWeight: 'bold', color: '#1d5e3f' }}>4.</Typography>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    Real-Time Tracking
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    You can track your order status and delivery progress from your account.
                  </Typography>
                </Box>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        {/* Help Section */}
        {paymentStatus === 'pending' && (
          <Alert severity="info" sx={{ mb: 4 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
              ❓ Need Help?
            </Typography>
            <Typography variant="body2">
              If you have trouble making payment, please contact our support team via WhatsApp or call us.
              Do not use a different order number or reference.
            </Typography>
          </Alert>
        )}

        {/* Action Buttons */}
        <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
          <Button
            variant="outlined"
            fullWidth
            onClick={() => fetchPaymentStatus()}
            disabled={refreshing}
          >
            {refreshing ? 'Refreshing...' : 'Refresh Status'}
          </Button>

          <Button
            variant="contained"
            fullWidth
            startIcon={<DownloadIcon />}
            sx={{ backgroundColor: '#1d5e3f' }}
            onClick={() => {
              // Download receipt logic here
              showNotificationMessage('info', 'Receipt download feature coming soon');
            }}
          >
            Download Receipt
          </Button>

          <Button
            variant="text"
            fullWidth
            onClick={() => navigate('/account')}
          >
            Back to Orders
          </Button>
        </Stack>

        {/* Notification */}
        {notification.message && (
          <Box
            sx={{
              position: 'fixed',
              bottom: 20,
              right: 20,
              backgroundColor:
                notification.type === 'success'
                  ? '#4caf50'
                  : notification.type === 'error'
                  ? '#f44336'
                  : '#2196f3',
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

export default PaymentStatusPage;
