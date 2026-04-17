import React, { useEffect, useState } from 'react';
import { Box, Grid, Card, CardContent, Typography, Button, TextField, Stack, Avatar, Chip, LinearProgress } from '@mui/material';
import { apiClient } from '../services/api';

export default function ProviderPortal() {
  const [myVendors, setMyVendors] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productForm, setProductForm] = useState({ name: '', price: '' });

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const [vRes, oRes] = await Promise.all([apiClient.get('/vendors'), apiClient.get('/orders')]);
        setMyVendors(vRes.data.data || []);
        setOrders(oRes.data.data || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) {
    return (
      <Box sx={{ py: 6, textAlign: 'center' }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Loading provider data…</Typography>
        <LinearProgress sx={{ mx: 'auto', width: { xs: '90%', md: 400 } }} />
      </Box>
    );
  }

  const createProduct = async () => {
    try {
      // Example: apiClient.post(`/vendors/${vendorId}/products`, productForm)
      alert('Product created (mock)');
      setProductForm({ name: '', price: '' });
    } catch (e) {
      console.error(e);
      alert('Failed to create product');
    }
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>Provider Portal</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>My Vendors</Typography>
              <Stack spacing={2}>
                {myVendors.map((v) => (
                  <Stack key={v.id} direction="row" spacing={2} alignItems="center">
                    <Avatar src={v.logo || ''} />
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ fontWeight: 700 }}>{v.name}</Typography>
                      <Typography variant="caption" sx={{ color: '#666' }}>{v.location}</Typography>
                    </Box>
                    <Chip label={`${orders.filter(o => o.vendor_id === v.id).length} orders`} />
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>Quick Add Product</Typography>
              <Stack spacing={2}>
                <TextField label="Name" value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} size="small" />
                <TextField label="Price" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} size="small" />
                <Button variant="contained" onClick={createProduct}>Create</Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>Orders for My Vendors</Typography>
              <Grid container spacing={2}>
                {orders.slice(0,10).map((o) => (
                  <Grid key={o.id} item xs={12} sm={6} md={4}>
                    <Box sx={{ p:2, borderRadius: 2, border: '1px solid #eee' }}>
                      <Typography sx={{ fontWeight: 700 }}>#{o.id}</Typography>
                      <Typography variant="caption">Customer: {o.customer_phone}</Typography>
                      <Typography variant="body2">Amount: TZS {(o.total_amount||0).toLocaleString()}</Typography>
                      <Typography variant="caption">Status: {o.status}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
