import React, { useState } from 'react';
import {
  Box,
  Card,
  TextField,
  Button,
  Typography,
  Container,
  Divider,
  Alert,
  CircularProgress,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { Visibility, VisibilityOff, Phone, Lock } from '@mui/icons-material';

function LoginFormMUI({ onSubmit, isLoading = false, error = '', mode = 'login' }) {
  const [formMode, setFormMode] = useState(mode);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    phone_number: '',
    password: '',
    confirm_password: '',
    first_name: '',
    last_name: '',
    email: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData, formMode);
    }
  };

  const isFormValid = () => {
    if (formMode === 'login') {
      return formData.phone_number && formData.password;
    } else {
      return formData.phone_number && formData.password && 
             formData.confirm_password && formData.first_name &&
             formData.password === formData.confirm_password;
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Card
        sx={{
          p: 4,
          borderRadius: '15px',
          boxShadow: '0 4px 20px rgba(29, 94, 63, 0.1)',
        }}
      >
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 900, color: '#1d5e3f', mb: 1 }}>
            {formMode === 'login' ? '👋 Welcome Back' : '🚀 Join BUZA'}
          </Typography>
          <Typography variant="body2" sx={{ color: '#666' }}>
            {formMode === 'login' 
              ? 'Login to your account and start ordering' 
              : 'Create your account to enjoy exclusive offers'}
          </Typography>
        </Box>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {/* Form */}
        <Box component="form" onSubmit={handleSubmit} noValidate>
          {/* Registration Fields */}
          {formMode === 'register' && (
            <>
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5, mb: 1.5 }}>
                <TextField
                  fullWidth
                  label="First Name"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                      '&:hover fieldset': { borderColor: '#ff8c42' },
                    },
                  }}
                />
                <TextField
                  fullWidth
                  label="Last Name"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  variant="outlined"
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '10px',
                      '&:hover fieldset': { borderColor: '#ff8c42' },
                    },
                  }}
                />
              </Box>

              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                variant="outlined"
                size="small"
                sx={{
                  mb: 1.5,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '10px',
                    '&:hover fieldset': { borderColor: '#ff8c42' },
                  },
                }}
              />
            </>
          )}

          {/* Phone Number */}
          <TextField
            fullWidth
            label="Phone Number"
            name="phone_number"
            value={formData.phone_number}
            onChange={handleChange}
            placeholder="+255 123 456 789"
            required
            variant="outlined"
            size="small"
            sx={{ mb: 1.5 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Phone sx={{ color: '#ff8c42', mr: 1 }} />
                </InputAdornment>
              ),
            }}
          />

          {/* Password */}
          <TextField
            fullWidth
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={handleChange}
            required
            variant="outlined"
            size="small"
            sx={{ mb: 1.5 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock sx={{ color: '#ff8c42', mr: 1 }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    size="small"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* Confirm Password (Register only) */}
          {formMode === 'register' && (
            <TextField
              fullWidth
              label="Confirm Password"
              name="confirm_password"
              type={showConfirmPassword ? 'text' : 'password'}
              value={formData.confirm_password}
              onChange={handleChange}
              required
              variant="outlined"
              size="small"
              sx={{ mb: 1.5 }}
              error={formData.password && formData.confirm_password && formData.password !== formData.confirm_password}
              helperText={
                formData.password && formData.confirm_password && formData.password !== formData.confirm_password
                  ? 'Passwords do not match'
                  : ''
              }
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: '#ff8c42', mr: 1 }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      edge="end"
                      size="small"
                    >
                      {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          )}

          {/* Submit Button */}
          <Button
            fullWidth
            variant="contained"
            size="large"
            type="submit"
            disabled={isLoading || !isFormValid()}
            sx={{
              background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
              color: '#fff',
              fontWeight: 800,
              textTransform: 'uppercase',
              py: 1.5,
              borderRadius: '50px',
              mb: 2,
              '&:hover': {
                background: 'linear-gradient(135deg, #ffc857 0%, #ff8c42 100%)',
              },
            }}
          >
            {isLoading ? (
              <>
                <CircularProgress size={20} sx={{ mr: 1, color: '#fff' }} />
                {formMode === 'login' ? 'Logging in...' : 'Creating account...'}
              </>
            ) : formMode === 'login' ? (
              'Login'
            ) : (
              'Create Account'
            )}
          </Button>

          {/* Toggle Mode */}
          <Divider sx={{ my: 2 }}>OR</Divider>

          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>
              {formMode === 'login' ? "Don't have an account?" : 'Already have an account?'}
            </Typography>
            <Button
              onClick={() => {
                setFormMode(formMode === 'login' ? 'register' : 'login');
                setFormData({
                  phone_number: '',
                  password: '',
                  confirm_password: '',
                  first_name: '',
                  last_name: '',
                  email: '',
                });
              }}
              sx={{
                color: '#ff8c42',
                textTransform: 'uppercase',
                fontWeight: 700,
                '&:hover': { background: 'rgba(255, 140, 66, 0.1)' },
              }}
            >
              {formMode === 'login' ? 'Sign Up' : 'Back to Login'}
            </Button>
          </Box>
        </Box>

        {/* Footer Note */}
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            textAlign: 'center',
            color: '#999',
            mt: 2,
          }}
        >
          By continuing, you agree to our Terms of Service and Privacy Policy
        </Typography>
      </Card>
    </Container>
  );
}

export default LoginFormMUI;
