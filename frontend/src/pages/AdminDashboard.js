import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Container,
  Paper,
  Card,
  CardContent,
  CardHeader,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  Chip,
  IconButton,
  Tooltip,
  Typography,
  Divider,
  Stack,
  LinearProgress,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  ShoppingCart as OrdersIcon,
  TrendingUp as RevenueIcon,
  People as VendorsIcon,
  Payment as PaymentIcon,
  Edit as EditIcon,
  Visibility as ViewIcon,
  Search as SearchIcon,
  Download as DownloadIcon,
} from '@mui/icons-material';
import HeaderMUI from '../components/HeaderMUI';
import FooterMUI from '../components/FooterMUI';
import { apiClient } from '../services/api';

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    averageOrderValue: 0,
    paidOrders: 0,
    pendingOrders: 0,
    paymentMethods: {},
  });

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [ordersRes, vendorsRes] = await Promise.all([
        apiClient.get('/orders'),
        apiClient.get('/vendors'),
      ]);

      const ordersList = ordersRes.data.data || [];
      const vendorsList = vendorsRes.data.data || [];
      setOrders(ordersList);
      setVendors(vendorsList);
      calculateAnalytics(ordersList, vendorsList);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const calculateAnalytics = (ordersList, vendorsList) => {
    const totalOrders = ordersList.length;
    const totalRevenue = ordersList.reduce((sum, order) => sum + (order.total_amount || 0), 0);
    const averageOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
    const paidOrders = ordersList.filter(o => o.payment_status === 'paid').length;
    const pendingOrders = ordersList.filter(o => o.status === 'pending').length;

    const paymentMethods = {};
    ordersList.forEach(order => {
      const method = order.payment_method || 'Cash';
      paymentMethods[method] = (paymentMethods[method] || 0) + 1;
    });

    setAnalytics({
      totalOrders,
      totalRevenue,
      averageOrderValue,
      paidOrders,
      pendingOrders,
      paymentMethods,
    });
  };

  // fetchData handled above with useCallback

  if (loading) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <HeaderMUI />
        <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#f5f5f5' }}>
          <Stack spacing={2} alignItems="center">
            <Typography variant="h5" sx={{ color: '#1d5e3f' }}>Loading Dashboard...</Typography>
            <LinearProgress sx={{ width: 300 }} />
          </Stack>
        </Box>
        <FooterMUI />
      </Box>
    );
  }

  // Calculate KPIs
  const stats = [
    { label: 'Total Orders', value: analytics.totalOrders, icon: OrdersIcon, color: '#1d5e3f', gradient: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)' },
    { label: 'Total Revenue', value: `TZS ${(analytics.totalRevenue || 0).toLocaleString()}`, icon: RevenueIcon, color: '#ff8c42', gradient: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)' },
    { label: 'Paid Orders', value: analytics.paidOrders, icon: PaymentIcon, color: '#5dd9c1', gradient: 'linear-gradient(135deg, #5dd9c1 0%, #4ba39c 100%)' },
    { label: 'Active Vendors', value: vendors.length, icon: VendorsIcon, color: '#e8a87c', gradient: 'linear-gradient(135deg, #e8a87c 0%, #d4956f 100%)' }
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#f5f7fa' }}>
      <HeaderMUI />

      {/* Main Dashboard */}
      <Box component="main" sx={{ flex: 1, py: 4 }}>
        <Container maxWidth="xl">
          {/* Header Section */}
          <Box sx={{ mb: 4 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={2}>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 900, color: '#1d5e3f', mb: 1 }}>
                  <DashboardIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                  Admin Dashboard
                </Typography>
                <Typography variant="body2" sx={{ color: '#666' }}>
                  Welcome back! Here's your platform overview
                </Typography>
              </Box>
              <Button
                variant="contained"
                sx={{
                  background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)',
                  color: '#fff',
                  fontWeight: 700,
                  borderRadius: '8px',
                }}
              >
                <DownloadIcon sx={{ mr: 1 }} /> Export Report
              </Button>
            </Stack>
          </Box>

          {/* KPI Cards */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <Grid item xs={12} sm={6} md={3} key={idx}>
                  <Card
                    sx={{
                      background: stat.gradient,
                      color: '#fff',
                      borderRadius: '12px',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 16px 40px rgba(0,0,0,0.2)',
                      },
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        width: '100px',
                        height: '100px',
                        background: 'rgba(255,255,255,0.1)',
                        borderRadius: '50%',
                        transform: 'translate(30px, -30px)',
                      },
                    }}
                  >
                    <CardContent sx={{ position: 'relative', zIndex: 1 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                        <Box>
                          <Typography variant="body2" sx={{ opacity: 0.9, mb: 1, fontSize: '0.9rem', fontWeight: 600 }}>
                            {stat.label}
                          </Typography>
                          <Typography variant="h4" sx={{ fontWeight: 900, mb: 1 }}>
                            {stat.value}
                          </Typography>
                          <Typography variant="caption" sx={{ opacity: 0.8 }}>
                            Updated now
                          </Typography>
                        </Box>
                        <Box sx={{ p: 1.5, background: 'rgba(255,255,255,0.2)', borderRadius: '8px' }}>
                          <Icon sx={{ fontSize: 28 }} />
                        </Box>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          {/* Tabs Section */}
          <Paper sx={{ borderRadius: '12px', boxShadow: 'none', border: '1px solid #e0e0e0' }}>
            <Tabs
              value={activeTab}
              onChange={(e, val) => setActiveTab(val)}
              sx={{
                borderBottom: '1px solid #e0e0e0',
                '& .MuiTab-root': { fontWeight: 600, textTransform: 'capitalize', fontSize: '0.95rem' },
                '& .Mui-selected': { color: '#1d5e3f' },
                '& .MuiTabs-indicator': { background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)' },
              }}
            >
              <Tab label="Orders" />
              <Tab label="Vendors" />
              <Tab label="Payments" />
            </Tabs>

            {/* Orders Tab */}
            {activeTab === 0 && (
              <Box sx={{ p: 3 }}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
                  <TextField
                    placeholder="Search orders..."
                    size="small"
                    InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
                    sx={{ flex: 1 }}
                  />
                  <FormControl size="small" sx={{ minWidth: 150 }}>
                    <InputLabel>Status</InputLabel>
                    <Select label="Status">
                      <MenuItem value="">All</MenuItem>
                      <MenuItem value="pending">Pending</MenuItem>
                      <MenuItem value="confirmed">Confirmed</MenuItem>
                      <MenuItem value="delivered">Delivered</MenuItem>
                    </Select>
                  </FormControl>
                </Stack>

                <TableContainer sx={{ borderRadius: '8px', border: '1px solid #e0e0e0' }}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ background: '#f5f5f5' }}>
                        <TableCell sx={{ fontWeight: 700, color: '#1d5e3f' }}>Order ID</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1d5e3f' }}>Customer</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1d5e3f' }}>Amount</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1d5e3f' }}>Status</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1d5e3f' }}>Payment</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1d5e3f' }}>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {orders.slice(0, 10).map((order) => (
                        <TableRow
                          key={order.id}
                          sx={{
                            borderBottom: '1px solid #e0e0e0',
                            '&:hover': { bgcolor: '#f9f9f9' },
                            transition: 'all 0.2s ease',
                          }}
                        >
                          <TableCell sx={{ fontWeight: 600, color: '#1d5e3f' }}>#{order.id}</TableCell>
                          <TableCell>{order.customer_phone}</TableCell>
                          <TableCell sx={{ fontWeight: 600 }}>TZS {(order.total_amount || 0).toLocaleString()}</TableCell>
                          <TableCell>
                            <Chip
                              label={order.status}
                              size="small"
                              color={order.status === 'delivered' ? 'success' : order.status === 'pending' ? 'warning' : 'default'}
                              variant="filled"
                              sx={{ fontWeight: 600 }}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={order.payment_status}
                              size="small"
                              color={order.payment_status === 'paid' ? 'success' : 'error'}
                              variant="outlined"
                              sx={{ fontWeight: 600 }}
                            />
                          </TableCell>
                          <TableCell>
                            <Tooltip title="View Details">
                              <IconButton
                                size="small"
                                onClick={() => setSelectedOrder(order)}
                                sx={{ color: '#1d5e3f' }}
                              >
                                <ViewIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            )}

            {/* Vendors Tab */}
            {activeTab === 1 && (
              <Box sx={{ p: 3 }}>
                <Grid container spacing={3}>
                  {vendors.slice(0, 6).map((vendor) => (
                    <Grid item xs={12} sm={6} md={4} key={vendor.id}>
                      <Card sx={{ borderRadius: '12px', transition: 'all 0.3s ease', '&:hover': { boxShadow: '0 12px 40px rgba(0,0,0,0.15)' } }}>
                        <CardHeader
                          title={vendor.name}
                          subheader={vendor.location}
                          sx={{ pb: 1 }}
                          titleTypographyProps={{ fontWeight: 700, color: '#1d5e3f' }}
                        />
                        <Divider />
                        <CardContent>
                          <Stack spacing={1.5}>
                            <Stack direction="row" justifyContent="space-between">
                              <Typography variant="body2" sx={{ color: '#666' }}>Orders:</Typography>
                              <Typography sx={{ fontWeight: 700, color: '#1d5e3f' }}>
                                {orders.filter(o => o.vendor_id === vendor.id).length}
                              </Typography>
                            </Stack>
                            <Stack direction="row" justifyContent="space-between">
                              <Typography variant="body2" sx={{ color: '#666' }}>Rating:</Typography>
                              <Typography sx={{ fontWeight: 700, color: '#ff8c42' }}>⭐ {vendor.rating || 'N/A'}</Typography>
                            </Stack>
                            <Divider />
                            <Button
                              variant="outlined"
                              size="small"
                              startIcon={<EditIcon />}
                              fullWidth
                              sx={{ textTransform: 'none', color: '#1d5e3f', borderColor: '#1d5e3f' }}
                            >
                              Manage
                            </Button>
                          </Stack>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}

            {/* Payments Tab */}
            {activeTab === 2 && (
              <Box sx={{ p: 3 }}>
                <Grid container spacing={3} sx={{ mb: 3 }}>
                  <Grid item xs={12} sm={6}>
                    <Card sx={{ background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)', color: '#fff', borderRadius: '12px' }}>
                      <CardContent>
                        <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>Average Order Value</Typography>
                        <Typography variant="h4" sx={{ fontWeight: 900 }}>TZS {(analytics.averageOrderValue || 0).toLocaleString()}</Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Card sx={{ background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)', color: '#fff', borderRadius: '12px' }}>
                      <CardContent>
                        <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>Payment Methods</Typography>
                        <Typography variant="h4" sx={{ fontWeight: 900 }}>{Object.keys(analytics.paymentMethods || {}).length}</Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>

                <Card>
                  <CardHeader title="Payment Method Breakdown" titleTypographyProps={{ fontWeight: 700, color: '#1d5e3f' }} />
                  <Divider />
                  <CardContent>
                    <Stack spacing={2}>
                      {Object.entries(analytics.paymentMethods || {}).map(([method, count]) => (
                        <Box key={method}>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography sx={{ fontWeight: 600, color: '#1d5e3f' }}>{method}</Typography>
                            <Typography sx={{ fontWeight: 700 }}>{count} orders</Typography>
                          </Stack>
                          <LinearProgress
                            variant="determinate"
                            value={(count / orders.length) * 100}
                            sx={{
                              height: 8,
                              borderRadius: '4px',
                              background: '#e0e0e0',
                              '& .MuiLinearProgress-bar': { background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)' },
                            }}
                          />
                        </Box>
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Box>
            )}
          </Paper>

          {/* Order Details Modal */}
          <Dialog open={!!selectedOrder} onClose={() => setSelectedOrder(null)} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ fontWeight: 700, color: '#1d5e3f' }}>Order Details</DialogTitle>
            <Divider />
            {selectedOrder && (
              <DialogContent sx={{ pt: 3 }}>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#666', fontWeight: 600 }}>Order ID</Typography>
                    <Typography sx={{ fontWeight: 700, color: '#1d5e3f' }}>#{selectedOrder.id}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#666', fontWeight: 600 }}>Customer Phone</Typography>
                    <Typography>{selectedOrder.customer_phone}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#666', fontWeight: 600 }}>Amount</Typography>
                    <Typography sx={{ fontWeight: 700 }}>TZS {(selectedOrder.total_amount || 0).toLocaleString()}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#666', fontWeight: 600 }}>Status</Typography>
                    <Chip label={selectedOrder.status} color="primary" size="small" sx={{ mt: 0.5 }} />
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#666', fontWeight: 600 }}>Payment Status</Typography>
                    <Chip
                      label={selectedOrder.payment_status}
                      color={selectedOrder.payment_status === 'paid' ? 'success' : 'error'}
                      size="small"
                      sx={{ mt: 0.5 }}
                    />
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#666', fontWeight: 600 }}>Created</Typography>
                    <Typography variant="body2">{new Date(selectedOrder.created_at).toLocaleString()}</Typography>
                  </Box>
                </Stack>
              </DialogContent>
            )}
            <DialogActions sx={{ p: 2 }}>
              <Button onClick={() => setSelectedOrder(null)}>Close</Button>
            </DialogActions>
          </Dialog>
        </Container>
      </Box>

      <FooterMUI />
    </Box>
  );
}

export default AdminDashboard;
