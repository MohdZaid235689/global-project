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
  Grid,
} from '@mui/material';
import {
  SearchOff as SearchOffIcon,
  Home as HomeIcon,
  ArrowBack as ArrowBackIcon,
  Explore as ExploreIcon,
  Help as HelpIcon,
  Lightbulb as LightbulbIcon,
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

const NotFoundPage = () => {
  const navigate = useNavigate();
  const theme = useTheme();

  const handleGoHome = () => {
    navigate('/dashboard');
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const suggestions = [
    {
      icon: <HomeIcon />,
      title: 'Dashboard',
      description: 'Return to your main dashboard',
      action: () => navigate('/dashboard'),
    },
    {
      icon: <ExploreIcon />,
      title: 'Browse Quotes',
      description: 'Explore available quotes',
      action: () => navigate('/quotes/all-quotes'),
    },
    {
      icon: <HelpIcon />,
      title: 'Help Center',
      description: 'Get assistance and support',
      action: () => console.log('Help center clicked'),
    },
  ];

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
      }}
    >
      {/* Background Pattern */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `radial-gradient(circle at 20% 80%, ${alpha(THEME_COLORS.primary, 0.1)} 0%, transparent 50%),
                           radial-gradient(circle at 80% 20%, ${alpha(THEME_COLORS.primary, 0.08)} 0%, transparent 50%)`,
          zIndex: 0,
        }}
      />

      <Container 
        maxWidth="lg" 
        sx={{ 
          position: 'relative', 
          zIndex: 1,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            backgroundColor: THEME_COLORS.background.paper,
            borderRadius: '24px',
            padding: { xs: theme.spacing(4), md: theme.spacing(6) },
            border: `1px solid ${THEME_COLORS.border}`,
            boxShadow: `0 12px 40px ${alpha('#000000', 0.5)}`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Top Border */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: `linear-gradient(90deg, ${THEME_COLORS.primary}, ${THEME_COLORS.primaryDark})`,
            }}
          />

          <Grid container spacing={4} alignItems="center">
            {/* Icon Section */}
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  mb: { xs: 2, md: 0 },
                }}
              >
                <Box
                  sx={{
                    width: { xs: 120, md: 150 },
                    height: { xs: 120, md: 150 },
                    borderRadius: '50%',
                    backgroundColor: alpha(THEME_COLORS.primary, 0.1),
                    border: `3px solid ${THEME_COLORS.primary}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                  }}
                >
                  <SearchOffIcon 
                    sx={{ 
                      fontSize: { xs: 60, md: 80 },
                      color: THEME_COLORS.primary,
                    }} 
                  />
                </Box>
              </Box>
            </Grid>

            {/* Text Content */}
            <Grid item xs={12} md={6}>
              {/* 404 Number */}
              <Typography
                sx={{
                  fontSize: { xs: '5rem', md: '7rem' },
                  fontWeight: 900,
                  color: THEME_COLORS.primary,
                  marginBottom: 1,
                  lineHeight: 0.8,
                  textAlign: { xs: 'center', md: 'left' },
                }}
              >
                404
              </Typography>

              {/* Title */}
              <Typography
                variant="h4"
                sx={{
                  color: THEME_COLORS.text.primary,
                  fontWeight: 700,
                  marginBottom: 2,
                  fontSize: { xs: '1.8rem', md: '2.5rem' },
                  textAlign: { xs: 'center', md: 'left' },
                }}
              >
                Oops! Page Not Found
              </Typography>

              {/* Description */}
              <Typography
                variant="body1"
                sx={{
                  color: THEME_COLORS.text.secondary,
                  marginBottom: 4,
                  fontSize: { xs: '1rem', md: '1.2rem' },
                  lineHeight: 1.7,
                  textAlign: { xs: 'center', md: 'left' },
                }}
              >
                The page you're looking for doesn't exist or has been moved. 
                Don't worry, it happens to the best of us!
              </Typography>

              {/* Action Buttons */}
              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  justifyContent: { xs: 'center', md: 'flex-start' },
                  flexWrap: 'wrap',
                  marginBottom: 4,
                }}
              >
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<HomeIcon />}
                  onClick={handleGoHome}
                  sx={{
                    backgroundColor: THEME_COLORS.primary,
                    color: '#FFFFFF',
                    padding: '14px 28px',
                    borderRadius: '12px',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': {
                      backgroundColor: THEME_COLORS.primaryDark,
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Go Home
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<ArrowBackIcon />}
                  onClick={handleGoBack}
                  sx={{
                    borderColor: THEME_COLORS.border,
                    color: THEME_COLORS.text.primary,
                    padding: '14px 28px',
                    borderRadius: '12px',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    borderWidth: 2,
                    '&:hover': {
                      borderColor: THEME_COLORS.primary,
                      backgroundColor: THEME_COLORS.background.hover,
                      transform: 'translateY(-2px)',
                      borderWidth: 2,
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  Go Back
                </Button>
              </Box>
            </Grid>
          </Grid>

          <Divider 
            sx={{ 
              width: '100%',
              marginY: 4, 
              borderColor: THEME_COLORS.divider,
            }} 
          />

          {/* Helpful Suggestions */}
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <LightbulbIcon 
              sx={{ 
                color: THEME_COLORS.primary,
                fontSize: 32,
                mb: 1,
              }} 
            />
            <Typography
              variant="h5"
              sx={{
                color: THEME_COLORS.text.primary,
                fontWeight: 600,
                marginBottom: 1,
              }}
            >
              Here's what you can do instead:
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: THEME_COLORS.text.secondary,
                fontSize: '1rem',
              }}
            >
              Choose from these popular sections to get back on track
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {suggestions.map((suggestion, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper
                  elevation={0}
                  sx={{
                    backgroundColor: alpha(THEME_COLORS.background.secondary, 0.7),
                    border: `1px solid ${THEME_COLORS.divider}`,
                    borderRadius: '16px',
                    padding: 3,
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: THEME_COLORS.background.hover,
                      borderColor: THEME_COLORS.primary,
                      transform: 'translateY(-5px)',
                    },
                  }}
                  onClick={suggestion.action}
                >
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      backgroundColor: alpha(THEME_COLORS.primary, 0.1),
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 16px auto',
                    }}
                  >
                    {React.cloneElement(suggestion.icon, {
                      sx: { color: THEME_COLORS.primary, fontSize: 28 }
                    })}
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      color: THEME_COLORS.text.primary,
                      fontWeight: 600,
                      marginBottom: 1,
                    }}
                  >
                    {suggestion.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: THEME_COLORS.text.secondary,
                      fontSize: '0.9rem',
                    }}
                  >
                    {suggestion.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          {/* Fun Fact */}
          <Box
            sx={{
              backgroundColor: alpha(THEME_COLORS.primary, 0.05),
              borderRadius: '12px',
              padding: 3,
              border: `1px solid ${alpha(THEME_COLORS.primary, 0.1)}`,
              textAlign: 'center',
              marginTop: 4,
            }}
          >
            <Typography
              variant="body2"
              sx={{
                color: THEME_COLORS.text.tertiary,
                fontSize: '0.9rem',
                fontStyle: 'italic',
              }}
            >
              💡 <strong>Fun Fact:</strong> The 404 error was named after a room number at CERN 
              where the World Wide Web was invented. Room 404 contained the central database!
            </Typography>
          </Box>
        </Paper>

        {/* Footer */}
        <Typography
          variant="body2"
          sx={{
            color: THEME_COLORS.text.tertiary,
            textAlign: 'center',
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

export default NotFoundPage;
