import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1d5e3f', // Dark Green (Primary brand)
      light: '#2d7a52',
      dark: '#0f3d25',
      contrastText: '#fff',
    },
    secondary: {
      main: '#5dd9c1', // Robin's Egg Blue (Secondary brand - use sparingly)
      light: '#7ee5d0',
      dark: '#3fc9b0',
      contrastText: '#fff',
    },
    success: {
      main: '#1d5e3f',
    },
    warning: {
      main: '#ffc857',
    },
    info: {
      main: '#5dd9c1', // Robin's egg blue
    },
    background: {
      default: '#f0f0f0', // Bright Grey (Neutral balance)
      paper: '#f5efe0', // Beige (for cards and accents)
    },
    text: {
      primary: '#1d5e3f',
      secondary: '#666',
    },
    // Custom CTA colors
    cta: {
      warm: '#ff8c42', // Warm orange for CTAs
      warmLight: '#ffc857', // Warm yellow for CTAs
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '3.2rem',
      fontWeight: 900,
      letterSpacing: '-1.5px',
      lineHeight: 1.15,
    },
    h2: {
      fontSize: '2.2rem',
      fontWeight: 800,
    },
    h3: {
      fontSize: '1.8rem',
      fontWeight: 700,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.95rem',
      lineHeight: 1.5,
    },
    button: {
      textTransform: 'uppercase',
      fontWeight: 800,
      letterSpacing: '1.5px',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '50px',
          padding: '12px 32px',
          textTransform: 'uppercase',
          fontWeight: 800,
          letterSpacing: '1.5px',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-3px)',
            boxShadow: '0 12px 35px rgba(255, 140, 66, 0.5)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #2d7a52 0%, #3d8a62 100%)',
          },
        },
        containedSecondary: {
          background: 'linear-gradient(135deg, #ff8c42 0%, #ffc857 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #ffc857 0%, #ff8c42 100%)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '15px',
          boxShadow: '0 4px 15px rgba(29, 94, 63, 0.1)',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '0 8px 30px rgba(29, 94, 63, 0.15)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, #1d5e3f 0%, #2d7a52 100%)',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '&:hover fieldset': {
              borderColor: '#ff8c42',
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '20px',
          fontWeight: 600,
        },
      },
    },
  },
});

export default theme;
