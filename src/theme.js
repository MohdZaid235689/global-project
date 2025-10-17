// src/theme.js
import { createTheme } from '@mui/material/styles';

// Create a comprehensive custom theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#2596be',
      light: '#67bed9',
      dark: '#1a7a9a',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#f06548',
      light: '#ff8a73',
      dark: '#c54a2f',
      contrastText: '#ffffff',
    },
    success: {
      main: '#2e7d32',
      light: '#4caf50',
      dark: '#1b5e20',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#ed6c02',
      light: '#ff9800',
      dark: '#e65100',
      contrastText: '#ffffff',
    },
    error: {
      main: '#d32f2f',
      light: '#ef5350',
      dark: '#c62828',
      contrastText: '#ffffff',
    },
    info: {
      main: '#67bed9',
      light: '#8dd1e8',
      dark: '#4a9bb8',
      contrastText: '#ffffff',
    },
    custom: {
      lightBlue: '#e3f7ed',
      lightBlueText: '#2e7d32',
      lightCyan: '#67bed9',
      lightCyanText: '#01579b',
    },
    sidebar: {
      background: '#1a1a2e',
      text: '#b3b3b3',
      icon: '#b3b3b3',
      hover: 'rgba(255, 255, 255, 0.1)',
      active: 'rgba(255, 255, 255, 0.15)',
      border: 'rgba(255, 255, 255, 0.1)',
    },
    navbar: {
      background: '#ffffff',
      text: '#333333',
      icon: '#666666',
      searchBackground: '#f5f5f5',
      searchBorder: '#e0e0e0',
      hover: 'rgba(0, 0, 0, 0.04)',
      active: 'rgba(0, 0, 0, 0.08)',
      border: '#e0e0e0',
      notificationBadge: '#1976d2',
      notificationCount: '#ffffff',
    },
    layout: {
      background: '#f8f9fa',
      content: '#ffffff',
      paper: '#ffffff',
      card: '#ffffff',
      hover: 'rgba(0, 0, 0, 0.04)',
      active: 'rgba(0, 0, 0, 0.08)',
      border: '#e9ecef',
      divider: '#dee2e6',
      shadow: 'rgba(0, 0, 0, 0.1)',
      text: {
        primary: '#212529',
        secondary: '#6c757d',
        tertiary: '#adb5bd',
      },
    },
    grey: {
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#eeeeee',
      300: '#e0e0e0',
      400: '#bdbdbd',
      500: '#9e9e9e',
      600: '#757575',
      700: '#616161',
      800: '#424242',
      900: '#212121',
    },
    background: {
      default: '#fafafa',
      paper: '#ffffff',
    },
    text: {
      primary: '#212121',
      secondary: '#757575',
    },
  },
  typography: {
    fontFamily: 'Poppins, Arial, sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 600,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
    button: {
      fontSize: '0.875rem',
      fontWeight: 500,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 8,
  },
  spacing: 8,
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 500,
          padding: '8px 16px',
        },
        contained: {
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          '&:hover': {
            boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiBreadcrumbs: {
      styleOverrides: {
        root: {
          '& .MuiBreadcrumbs-separator': {
            margin: '0 8px',
          },
        },
      },
    },
  },
});

export default theme;
