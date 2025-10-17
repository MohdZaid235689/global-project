import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Tabs,
  Tab,
  Divider,
  Alert,
  Snackbar,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { 
  Add, 
  Business, 
  Person, 
  Settings,
  Description,
  LocationOn,
  Web,
  Star,
  CalendarToday,
  Category
} from '@mui/icons-material';
import { Button, Input, Selector } from '../ui';
import { DialogForm, PageForm } from './index';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: 24,
  borderRadius: 16,
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  border: `1px solid ${theme.palette.grey[200]}`,
}));

const DemoHeader = styled(Box)(({ theme }) => ({
  textAlign: 'center',
  marginBottom: 32,
  '& .demo-title': {
    fontSize: '2.5rem',
    fontWeight: 700,
    color: theme.palette.text.primary,
    marginBottom: 8,
  },
  '& .demo-subtitle': {
    fontSize: '1.125rem',
    color: theme.palette.text.secondary,
  },
}));

const TabPanel = ({ children, value, index, ...other }) => (
  <div
    role="tabpanel"
    hidden={value !== index}
    id={`form-tabpanel-${index}`}
    aria-labelledby={`form-tab-${index}`}
    {...other}
  >
    {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
  </div>
);

const FormDemo = () => {
  const [tabValue, setTabValue] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [pageFormOpen, setPageFormOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleDialogSubmit = (formData) => {
    setLoading(true);
    console.log('Dialog Form Data:', formData);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setDialogOpen(false);
      setSnackbarMessage('Company added successfully via dialog!');
      setSnackbarOpen(true);
    }, 2000);
  };

  const handlePageFormSubmit = (formData) => {
    setLoading(true);
    console.log('Page Form Data:', formData);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setPageFormOpen(false);
      setSnackbarMessage('Company added successfully via page form!');
      setSnackbarOpen(true);
    }, 2000);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const industryOptions = [
    { value: '', label: 'Select industry type' },
    { value: 'computer', label: 'Computer Industry', icon: <Settings /> },
    { value: 'chemical', label: 'Chemical Industries', icon: <Category /> },
    { value: 'health', label: 'Health Services', icon: <Person /> },
    { value: 'telecommunications', label: 'Telecommunications Services', icon: <Web /> },
    { value: 'textiles', label: 'Textiles: Clothing, Footwear', icon: <Description /> },
  ];

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', p: 3 }}>
      <DemoHeader>
        <Typography className="demo-title">
          Form Components Demo
        </Typography>
        <Typography className="demo-subtitle">
          Comprehensive form layouts with dialog and page forms
        </Typography>
      </DemoHeader>

      <StyledPaper>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs value={tabValue} onChange={handleTabChange} aria-label="form demo tabs">
            <Tab label="Dialog Forms" icon={<Add />} />
            <Tab label="Page Forms" icon={<Business />} />
            <Tab label="Form Components" icon={<Settings />} />
          </Tabs>
        </Box>

        <TabPanel value={tabValue} index={0}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h5" gutterBottom>
              Dialog Form Examples
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Modal dialogs for quick data entry with your custom light blue theme
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                color="primary"
                startIcon={<Add />}
                onClick={() => setDialogOpen(true)}
                size="large"
              >
                Open Add Company Dialog
              </Button>
              <Button
                variant="outlined"
                color="lightBlue"
                startIcon={<Business />}
                onClick={() => setDialogOpen(true)}
                size="large"
              >
                Company Dialog (Light Blue)
              </Button>
            </Box>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2">
              <strong>Dialog Form Features:</strong> Modal overlay, company logo upload, 
              form validation, custom styling with your light blue color scheme, 
              and responsive design.
            </Typography>
          </Alert>
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h5" gutterBottom>
              Page Form Examples
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Full-page forms with sections, stepper support, and comprehensive layouts
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                color="lightBlue"
                startIcon={<Business />}
                onClick={() => setPageFormOpen(true)}
                size="large"
              >
                Open Page Form
              </Button>
              <Button
                variant="outlined"
                color="primary"
                startIcon={<Add />}
                onClick={() => setPageFormOpen(true)}
                size="large"
              >
                Company Page Form
              </Button>
            </Box>
          </Box>

          <Alert severity="success" sx={{ mb: 3 }}>
            <Typography variant="body2">
              <strong>Page Form Features:</strong> Sectioned layout, logo upload area, 
              comprehensive form fields, stepper support, and full-page responsive design.
            </Typography>
          </Alert>
        </TabPanel>

        <TabPanel value={tabValue} index={2}>
          <Typography variant="h5" gutterBottom>
            Form Components Showcase
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Individual form components with your custom styling
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3, borderRadius: 2 }}>
                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Person />
                  Input Fields
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Input
                    label="Company Name"
                    placeholder="Enter company name"
                    startAdornment={<Business />}
                  />
                  <Input
                    label="Email"
                    placeholder="Enter email"
                    type="email"
                    startAdornment={<Web />}
                  />
                  <Input
                    label="Location"
                    placeholder="Enter location"
                    startAdornment={<LocationOn />}
                  />
                  <Input
                    label="Rating"
                    placeholder="Enter rating"
                    type="number"
                    startAdornment={<Star />}
                  />
                  <Input
                    label="Since"
                    placeholder="Enter date"
                    type="date"
                    startAdornment={<CalendarToday />}
                  />
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3, borderRadius: 2 }}>
                <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Settings />
                  Selectors
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Selector
                    label="Industry Type"
                    options={industryOptions}
                    placeholder="Select industry type"
                  />
                  <Selector
                    label="Company Size"
                    options={[
                      { value: 'small', label: 'Small (1-50 employees)' },
                      { value: 'medium', label: 'Medium (51-200 employees)' },
                      { value: 'large', label: 'Large (200+ employees)' },
                    ]}
                    placeholder="Select company size"
                  />
                  <Selector
                    label="Status"
                    options={[
                      { value: 'active', label: 'Active' },
                      { value: 'inactive', label: 'Inactive' },
                      { value: 'pending', label: 'Pending' },
                    ]}
                    placeholder="Select status"
                  />
                </Box>
              </Paper>
            </Grid>
          </Grid>

          <Divider sx={{ my: 3 }} />

          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6" gutterBottom>
              Form Action Buttons
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button variant="contained" color="lightBlue" startIcon={<Add />}>
                Add Company
              </Button>
              <Button variant="outlined" color="primary">
                Cancel
              </Button>
              <Button variant="contained" color="secondary" startIcon={<Settings />}>
                Save & Configure
              </Button>
            </Box>
          </Box>
        </TabPanel>
      </StyledPaper>

      {/* Dialog Form */}
      <DialogForm
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleDialogSubmit}
        loading={loading}
        title="Add Company"
      />

      {/* Page Form */}
      {pageFormOpen && (
        <PageForm
          title="Add New Company"
          onSubmit={handlePageFormSubmit}
          onCancel={() => setPageFormOpen(false)}
          loading={loading}
        />
      )}

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleSnackbarClose} severity="success" sx={{ width: '100%' }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default FormDemo;
