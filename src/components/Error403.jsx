import React from 'react';
import {
  Box,
  Typography,
  Button,
  Container,
  Paper,
  Divider,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Lock as LockIcon,
  Home as HomeIcon,
  ArrowBack as ArrowBackIcon,
  Security as SecurityIcon,
  ContactSupport as ContactSupportIcon,
  AdminPanelSettings as AdminIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

// Theme constants matching your layout
const THEME_COLORS = {
  primary: '#FF4444',
  primaryDark: '#E03E3E',
  background: {
    main: '#1A0F0A',
    secondary: '#2A1F1A',
    content: '#0F0F0F',
    paper: '#1F1F1F',
    hover: 'rgba(255, 68, 68, 0.1)',
    active: 'rgba(255, 68, 68, 0.15)',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#B8B8B8',
    tertiary: '#888888',
  },
  border: 'rgba(255, 68, 68, 0.2)',
  divider: 'rgba(255, 255, 255, 0.1)',
};

const Error403 = () => {
  const navigate = useNavigate();
  const theme = useTheme();

  const handleGoHome = () => {
    navigate('/dashboard');
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleContactSupport = () => {
    // You can implement contact support functionality here
    console.log('Contact support clicked');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: THEME_COLORS.background.main,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing(2),
        position: 'relative',
        overflow: 'hidden',
        
        // Background pattern
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `radial-gradient(circle at 25% 25%, ${alpha(THEME_COLORS.primary, 0.1)} 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, ${alpha(THEME_COLORS.primary, 0.05)} 0%, transparent 50%)`,
          zIndex: 0,
        },
      }}
    >
      <Container 
        maxWidth="md" 
        sx={{ 
          position: 'relative', 
          zIndex: 1,
          textAlign: 'center',
        }}
      >
        <Paper
          elevation={0}
          sx={{
            backgroundColor: THEME_COLORS.background.paper,
            borderRadius: '20px',
            padding: { xs: theme.spacing(4), md: theme.spacing(6) },
            border: `1px solid ${THEME_COLORS.border}`,
            boxShadow: `0 8px 32px ${alpha('#000000', 0.4)}`,
            position: 'relative',
            overflow: 'hidden',
            
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: `linear-gradient(90deg, ${THEME_COLORS.primary}, ${THEME_COLORS.primaryDark})`,
            },
          }}
        >
          {/* Lock Icon with Animation */}
          <Box
            sx={{
              mb: 4,
              position: 'relative',
              display: 'inline-block',
            }}
          >
            <Box
              sx={{
                width: { xs: 80, md: 100 },
                height: { xs: 80, md: 100 },
                borderRadius: '50%',
                backgroundColor: alpha(THEME_COLORS.primary, 0.1),
                border: `2px solid ${THEME_COLORS.primary}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                position: 'relative',
                animation: 'pulse 2s infinite',
                
                '@keyframes pulse': {
                  '0%': {
                    boxShadow: `0 0 0 0 ${alpha(THEME_COLORS.primary, 0.4)}`,
                  },
                  '70%': {
                    boxShadow: `0 0 0 10px ${alpha(THEME_COLORS.primary, 0)}`,
                  },
                  '100%': {
                    boxShadow: `0 0 0 0 ${alpha(THEME_COLORS.primary, 0)}`,
                  },
                },
              }}
            >
              <LockIcon 
                sx={{ 
                  fontSize: { xs: 40, md: 50 },
                  color: THEME_COLORS.primary,
                }} 
              />
            </Box>
          </Box>

          {/* Main Heading */}
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '4rem', md: '6rem' },
              fontWeight: 800,
              color: THEME_COLORS.primary,
              textShadow: `0 0 20px ${alpha(THEME_COLORS.primary, 0.3)}`,
              marginBottom: 2,
              lineHeight: 1,
            }}
          >
            403
          </Typography>

          {/* Subtitle */}
          <Typography
            variant="h4"
            sx={{
              color: THEME_COLORS.text.primary,
              fontWeight: 600,
              marginBottom: 2,
              fontSize: { xs: '1.5rem', md: '2rem' },
            }}
          >
            Access Denied
          </Typography>

          {/* Description */}
          <Typography
            variant="body1"
            sx={{
              color: THEME_COLORS.text.secondary,
              marginBottom: 4,
              fontSize: '1.1rem',
              maxWidth: 500,
              margin: '0 auto 2rem auto',
              lineHeight: 1.6,
            }}
          >
            You don't have permission to access this resource. This page is restricted to authorized users only.
          </Typography>

          <Divider 
            sx={{ 
              marginY: 4, 
              borderColor: THEME_COLORS.divider,
              width: '60%',
              margin: '2rem auto',
            }} 
          />

          {/* Action Buttons */}
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: 3,
            }}
          >
            <Button
              variant="contained"
              startIcon={<HomeIcon />}
              onClick={handleGoHome}
              sx={{
                backgroundColor: THEME_COLORS.primary,
                color: '#FFFFFF',
                padding: '12px 24px',
                borderRadius: '10px',
                fontSize: '1rem',
                fontWeight: 600,
                textTransform: 'none',
                boxShadow: `0 4px 15px ${alpha(THEME_COLORS.primary, 0.3)}`,
                '&:hover': {
                  backgroundColor: THEME_COLORS.primaryDark,
                  transform: 'translateY(-2px)',
                  boxShadow: `0 6px 20px ${alpha(THEME_COLORS.primary, 0.4)}`,
                },
                transition: 'all 0.3s ease',
              }}
            >
              Go to Dashboard
            </Button>

            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              onClick={handleGoBack}
              sx={{
                borderColor: THEME_COLORS.border,
                color: THEME_COLORS.text.primary,
                padding: '12px 24px',
                borderRadius: '10px',
                fontSize: '1rem',
                fontWeight: 600,
                textTransform: 'none',
                '&:hover': {
                  borderColor: THEME_COLORS.primary,
                  backgroundColor: THEME_COLORS.background.hover,
                  transform: 'translateY(-2px)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Go Back
            </Button>
          </Box>

          {/* Support Section */}
          <Box
            sx={{
              backgroundColor: alpha(THEME_COLORS.background.secondary, 0.5),
              borderRadius: '12px',
              padding: 3,
              border: `1px solid ${THEME_COLORS.divider}`,
              marginTop: 4,
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1,
                marginBottom: 2,
              }}
            >
              <AdminIcon 
                sx={{ 
                  color: THEME_COLORS.primary,
                  fontSize: 24,
                }} 
              />
              <Typography
                variant="h6"
                sx={{
                  color: THEME_COLORS.text.primary,
                  fontWeight: 600,
                }}
              >
                Need Access?
              </Typography>
            </Box>

            <Typography
              variant="body2"
              sx={{
                color: THEME_COLORS.text.secondary,
                marginBottom: 2,
                fontSize: '0.95rem',
              }}
            >
              If you believe you should have access to this page, please contact your administrator or support team.
            </Typography>

            <Button
              variant="text"
              startIcon={<ContactSupportIcon />}
              onClick={handleContactSupport}
              sx={{
                color: THEME_COLORS.primary,
                textTransform: 'none',
                fontWeight: 500,
                '&:hover': {
                  backgroundColor: THEME_COLORS.background.hover,
                },
              }}
            >
              Contact Support
            </Button>
          </Box>

          {/* Security Notice */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              marginTop: 4,
              padding: 2,
              backgroundColor: alpha(THEME_COLORS.primary, 0.05),
              borderRadius: '8px',
              border: `1px solid ${alpha(THEME_COLORS.primary, 0.1)}`,
            }}
          >
            <SecurityIcon 
              sx={{ 
                color: THEME_COLORS.primary,
                fontSize: 20,
              }} 
            />
            <Typography
              variant="caption"
              sx={{
                color: THEME_COLORS.text.tertiary,
                fontSize: '0.85rem',
                textAlign: 'center',
              }}
            >
              This incident has been logged for security purposes
            </Typography>
          </Box>
        </Paper>

        {/* Footer Text */}
        <Typography
          variant="body2"
          sx={{
            color: THEME_COLORS.text.tertiary,
            marginTop: 4,
            fontSize: '0.9rem',
          }}
        >
          © 2024 Dealership Quoting Portal. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default Error403;
