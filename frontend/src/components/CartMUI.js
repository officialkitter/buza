import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  TextField,
  Typography,
  Container,
  Grid,
  Divider,
  IconButton,
  Paper,
  Radio,
  FormControlLabel,
  FormControl,
  FormLabel,
} from '@mui/material';
import { Delete as DeleteIcon, Add as AddIcon, Remove as RemoveIcon } from '@mui/icons-material';

function CartMUI({ cartItems = [], onUpdateQuantity, onRemoveItem, onCheckout, deliveryLocation = '', onDeliveryChange, paymentMethod = 'cash', onPaymentChange }) {
  const [instructions, setInstructions] = useState('');
  const [phone, setPhone] = useState('');

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = 5000; // Flat delivery fee
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    if (!deliveryLocation || !phone) {
      alert('Please fill in delivery location and phone number');
      return;
    }
    if (onCheckout) {
      onCheckout({
        items: cartItems,
        subtotal,
        deliveryFee,
        total,
        deliveryLocation,
        phone,
        paymentMethod,
        specialInstructions: instructions,
      });
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 900, color: '#1d5e3f', mb: 3 }}>
        🛒 Your Cart
      </Typography>

      <Grid container spacing={3}>
        {/* Cart Items */}
        <Grid item xs={12} md={8}>
          {cartItems.length === 0 ? (
            <Card sx={{ p: 4, textAlign: 'center', borderRadius: '15px' }}>
              <Typography variant="h6" sx={{ color: '#999' }}>
                Your cart is empty
              </Typography>
              <Typography variant="body2" sx={{ color: '#bbb', mt: 1 }}>
                Start adding delicious meals from your favorite vendors
              </Typography>
            </Card>
          ) : (
            <TableContainer component={Paper} sx={{ borderRadius: '15px' }}>
              <Table>
                <TableHead sx={{ background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)' }}>
                  <TableRow>
                    <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Item</TableCell>
                    <TableCell align="center" sx={{ color: '#fff', fontWeight: 700 }}>Price</TableCell>
                    <TableCell align="center" sx={{ color: '#fff', fontWeight: 700 }}>Qty</TableCell>
                    <TableCell align="right" sx={{ color: '#fff', fontWeight: 700 }}>Total</TableCell>
                    <TableCell align="center" sx={{ color: '#fff', fontWeight: 700 }}>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {cartItems.map((item) => (
                    <TableRow
                      key={item.id}
                      sx={{
                        '&:hover': { background: '#f5efe0' },
                        borderBottom: '1px solid #eee',
                      }}
                    >
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Box sx={{ fontSize: '2rem' }}>🍽️</Box>
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 600, color: '#1d5e3f' }}>
                              {item.name}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#999' }}>
                              {item.vendor || 'BUZA Vendor'}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell align="center">
                        <Typography sx={{ fontWeight: 600, color: '#1d5e3f' }}>
                          Tsh {item.price?.toLocaleString() || 0}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                          <IconButton
                            size="small"
                            onClick={() => onUpdateQuantity && onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            sx={{ color: '#ff8c42' }}
                          >
                            <RemoveIcon fontSize="small" />
                          </IconButton>
                          <Typography sx={{ minWidth: '30px', textAlign: 'center', fontWeight: 600 }}>
                            {item.quantity}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() => onUpdateQuantity && onUpdateQuantity(item.id, item.quantity + 1)}
                            sx={{ color: '#1d5e3f' }}
                          >
                            <AddIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </TableCell>
                      <TableCell align="right">
                        <Typography sx={{ fontWeight: 700, color: '#ff8c42' }}>
                          Tsh {(item.price * item.quantity)?.toLocaleString() || 0}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <IconButton
                          size="small"
                          onClick={() => onRemoveItem && onRemoveItem(item.id)}
                          sx={{ color: '#ff4444' }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Grid>

        {/* Order Summary */}
        {cartItems.length > 0 && (
          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: '15px', position: 'sticky', top: 20 }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#1d5e3f', mb: 2 }}>
                  Order Summary
                </Typography>

                {/* Pricing */}
                <Box sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">Subtotal</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Tsh {subtotal.toLocaleString()}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="body2">Delivery Fee</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Tsh {deliveryFee.toLocaleString()}
                    </Typography>
                  </Box>
                  <Divider />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                    <Typography sx={{ fontWeight: 800, color: '#1d5e3f' }}>Total</Typography>
                    <Typography sx={{ fontWeight: 800, color: '#ff8c42', fontSize: '1.2rem' }}>
                      Tsh {total.toLocaleString()}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                {/* Delivery Location */}
                <TextField
                  fullWidth
                  label="Delivery Location"
                  placeholder="Your hostel/room number"
                  value={deliveryLocation}
                  onChange={(e) => onDeliveryChange && onDeliveryChange(e.target.value)}
                  size="small"
                  sx={{ mb: 2 }}
                />

                {/* Phone Number */}
                <TextField
                  fullWidth
                  label="Contact Phone"
                  placeholder="+255 123 456 789"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  size="small"
                  sx={{ mb: 2 }}
                />

                {/* Payment Method */}
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <FormLabel sx={{ fontWeight: 700, color: '#1d5e3f', mb: 1 }}>Payment Method</FormLabel>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {['cash', 'mpesa', 'tigo', 'airtel'].map((method) => (
                      <FormControlLabel
                        key={method}
                        control={
                          <Radio
                            checked={paymentMethod === method}
                            onChange={(e) => onPaymentChange && onPaymentChange(e.target.value)}
                            value={method}
                          />
                        }
                        label={method.charAt(0).toUpperCase() + method.slice(1)}
                      />
                    ))}
                  </Box>
                </FormControl>

                {/* Special Instructions */}
                <TextField
                  fullWidth
                  label="Special Instructions (Optional)"
                  placeholder="e.g., No salt, extra spicy..."
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  multiline
                  rows={2}
                  size="small"
                  sx={{ mb: 2 }}
                />

                {/* Checkout Button */}
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  sx={{
                    background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
                    color: '#fff',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    py: 1.5,
                    borderRadius: '50px',
                  }}
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                </Button>

                <Typography
                  variant="caption"
                  sx={{
                    display: 'block',
                    textAlign: 'center',
                    color: '#999',
                    mt: 2,
                  }}
                >
                  Estimated delivery: 30-45 minutes
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>
    </Container>
  );
}

export default CartMUI;
