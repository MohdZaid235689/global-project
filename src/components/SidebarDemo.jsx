import React, { useState } from 'react';
import { Box, Typography, Paper, Button, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Menu } from '@mui/icons-material';
import SidebarDrawer from './SidebarDrawer';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: 24,
  borderRadius: 16,
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  border: `1px solid ${theme.palette.grey[200]}`,
}));

const DemoContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  height: '100vh',
  backgroundColor: theme.palette.background.default,
}));

const MainContent = styled(Box)(({ theme }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
  transition: theme.transitions.create(['margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
}));

const SidebarDemo = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const handleDrawerToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleDrawerClose = () => {
    setSidebarOpen(false);
  };

  return (
    <DemoContainer>
      <SidebarDrawer
        open={sidebarOpen}
        onDrawerClose={handleDrawerClose}
        isMobile={isMobile}
      />
      
      <MainContent>
        <StyledPaper>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Button
              variant="outlined"
              startIcon={<Menu />}
              onClick={handleDrawerToggle}
            >
              Toggle Sidebar
            </Button>
            <Typography variant="h5" component="h1">
              Sidebar Theme Demo
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3, backgroundColor: '#151529', color: 'white' }}>
                <Typography variant="h6" gutterBottom>
                  Sidebar Background Color
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  <strong>Color:</strong> #151529
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  <strong>Text Color:</strong> #ffffff
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  <strong>Icon Color:</strong> #ffffff
                </Typography>
                <Typography variant="body2">
                  This dark blue background provides excellent contrast for white text and icons.
                </Typography>
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3, backgroundColor: '#f5f5f5' }}>
                <Typography variant="h6" gutterBottom>
                  Theme Integration
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  ✅ All colors are now defined in the theme
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  ✅ Consistent with your design system
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  ✅ Easy to customize and maintain
                </Typography>
                <Typography variant="body2">
                  ✅ Responsive design with proper hover states
                </Typography>
              </Paper>
            </Grid>

            <Grid item xs={12}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom>
                  Sidebar Features
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6} md={3}>
                    <Box sx={{ textAlign: 'center', p: 2 }}>
                      <Typography variant="h4" color="primary" gutterBottom>
                        🎨
                      </Typography>
                      <Typography variant="subtitle2" gutterBottom>
                        Theme Colors
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Dark blue background with white text and icons
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Box sx={{ textAlign: 'center', p: 2 }}>
                      <Typography variant="h4" color="primary" gutterBottom>
                        📱
                      </Typography>
                      <Typography variant="subtitle2" gutterBottom>
                        Responsive
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Collapsible sidebar with mobile support
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Box sx={{ textAlign: 'center', p: 2 }}>
                      <Typography variant="h4" color="primary" gutterBottom>
                        ⚡
                      </Typography>
                      <Typography variant="subtitle2" gutterBottom>
                        Interactive
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Smooth animations and hover effects
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Box sx={{ textAlign: 'center', p: 2 }}>
                      <Typography variant="h4" color="primary" gutterBottom>
                        🔧
                      </Typography>
                      <Typography variant="subtitle2" gutterBottom>
                        Customizable
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Easy to modify colors and styling
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>
          </Grid>
        </StyledPaper>
      </MainContent>
    </DemoContainer>
  );
};

export default SidebarDemo;
