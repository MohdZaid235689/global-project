import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Divider,
  Avatar,
  IconButton,
  Stepper,
  Step,
  StepLabel,
  StepContent,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { CameraAlt, Add, Save, ArrowBack } from '@mui/icons-material';
import { Button, Input, Selector } from '../ui';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: 32,
  borderRadius: 16,
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  border: `1px solid ${theme.palette.grey[200]}`,
}));

const FormHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 32,
  paddingBottom: 16,
  borderBottom: `2px solid ${theme.palette.primary.main}`,
  '& .header-title': {
    fontSize: '2rem',
    fontWeight: 700,
    color: theme.palette.text.primary,
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  '& .header-actions': {
    display: 'flex',
    gap: 12,
  },
}));

const FormSection = styled(Box)(({ theme }) => ({
  marginBottom: 32,
  '& .section-header': {
    display: 'flex',
    alignItems: 'center',
    marginBottom: 24,
    '& .section-title': {
      fontSize: '1.25rem',
      fontWeight: 600,
      color: theme.palette.text.primary,
      marginLeft: 12,
    },
    '& .section-icon': {
      width: 40,
      height: 40,
      backgroundColor: theme.palette.primary.main,
      color: 'white',
      borderRadius: 8,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
  '& .section-content': {
    paddingLeft: 52,
  },
}));

const LogoSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 24,
  marginBottom: 24,
  padding: 24,
  backgroundColor: theme.palette.grey[50],
  borderRadius: 12,
  border: `1px solid ${theme.palette.grey[200]}`,
  '& .logo-container': {
    position: 'relative',
  },
  '& .logo-avatar': {
    width: 100,
    height: 100,
    backgroundColor: theme.palette.grey[100],
    border: `2px dashed ${theme.palette.grey[300]}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2.5rem',
    color: theme.palette.grey[500],
  },
  '& .camera-icon': {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: theme.palette.primary.main,
    color: 'white',
    width: 32,
    height: 32,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: theme.palette.primary.dark,
    },
  },
  '& .logo-info': {
    flex: 1,
    '& .logo-title': {
      fontSize: '1.125rem',
      fontWeight: 600,
      color: theme.palette.text.primary,
      marginBottom: 4,
    },
    '& .logo-subtitle': {
      fontSize: '0.875rem',
      color: theme.palette.text.secondary,
      marginBottom: 12,
    },
  },
}));

const FormActions = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 32,
  paddingTop: 24,
  borderTop: `1px solid ${theme.palette.grey[200]}`,
  '& .left-actions': {
    display: 'flex',
    gap: 12,
  },
  '& .right-actions': {
    display: 'flex',
    gap: 12,
  },
}));

const PageForm = ({
  title = 'Add New Company',
  onSubmit,
  onCancel,
  initialData = {},
  loading = false,
  showSteps = false,
  steps = [],
  currentStep = 0,
  onStepChange,
  ...props
}) => {
  const [formData, setFormData] = useState({
    name: initialData.name || '',
    ownerName: initialData.ownerName || '',
    rating: initialData.rating || '',
    location: initialData.location || '',
    website: initialData.website || '',
    since: initialData.since || '',
    industryType: initialData.industryType || '',
    description: initialData.description || '',
    email: initialData.email || '',
    phone: initialData.phone || '',
    address: initialData.address || '',
    ...initialData,
  });

  const industryOptions = [
    { value: '', label: 'Select industry type' },
    { value: 'computer', label: 'Computer Industry' },
    { value: 'chemical', label: 'Chemical Industries' },
    { value: 'health', label: 'Health Services' },
    { value: 'telecommunications', label: 'Telecommunications Services' },
    { value: 'textiles', label: 'Textiles: Clothing, Footwear' },
    { value: 'finance', label: 'Financial Services' },
    { value: 'education', label: 'Education' },
    { value: 'retail', label: 'Retail' },
    { value: 'manufacturing', label: 'Manufacturing' },
  ];

  const handleInputChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const handleSelectChange = (field) => (value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const renderFormContent = () => (
    <Box>
      {/* Company Logo Section */}
      <LogoSection>
        <Box className="logo-container">
          <Avatar className="logo-avatar">
            <Add />
          </Avatar>
          <IconButton className="camera-icon">
            <CameraAlt />
          </IconButton>
        </Box>
        <Box className="logo-info">
          <Typography className="logo-title">Company Logo</Typography>
          <Typography className="logo-subtitle">
            Upload a high-quality logo for your company. Recommended size: 200x200px
          </Typography>
          <Button variant="outlined" size="small" startIcon={<CameraAlt />}>
            Upload Logo
          </Button>
        </Box>
      </LogoSection>

      {/* Basic Information */}
      <FormSection>
        <Box className="section-header">
          <Box className="section-icon">
            <Add />
          </Box>
          <Typography className="section-title">Basic Information</Typography>
        </Box>
        <Box className="section-content">
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Input
                label="Company Name"
                placeholder="Enter company name"
                value={formData.name}
                onChange={handleInputChange('name')}
                required
                fullWidth
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Input
                label="Owner Name"
                placeholder="Enter owner name"
                value={formData.ownerName}
                onChange={handleInputChange('ownerName')}
                required
                fullWidth
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Input
                label="Email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleInputChange('email')}
                type="email"
                required
                fullWidth
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Input
                label="Phone"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleInputChange('phone')}
                type="tel"
                fullWidth
              />
            </Grid>
            <Grid item xs={12}>
              <Input
                label="Description"
                placeholder="Enter company description"
                value={formData.description}
                onChange={handleInputChange('description')}
                multiline
                rows={3}
                fullWidth
              />
            </Grid>
          </Grid>
        </Box>
      </FormSection>

      <Divider sx={{ my: 3 }} />

      {/* Company Details */}
      <FormSection>
        <Box className="section-header">
          <Box className="section-icon">
            <Add />
          </Box>
          <Typography className="section-title">Company Details</Typography>
        </Box>
        <Box className="section-content">
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Input
                label="Rating"
                placeholder="Enter rating (1-5)"
                value={formData.rating}
                onChange={handleInputChange('rating')}
                type="number"
                inputProps={{ min: 1, max: 5, step: 0.1 }}
                fullWidth
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Input
                label="Since"
                placeholder="Enter establishment date"
                value={formData.since}
                onChange={handleInputChange('since')}
                type="date"
                fullWidth
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Input
                label="Website"
                placeholder="Enter website URL"
                value={formData.website}
                onChange={handleInputChange('website')}
                type="url"
                fullWidth
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Selector
                label="Industry Type"
                value={formData.industryType}
                onChange={handleSelectChange('industryType')}
                options={industryOptions}
                placeholder="Select industry type"
                required
                fullWidth
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Input
                label="Location"
                placeholder="Enter location"
                value={formData.location}
                onChange={handleInputChange('location')}
                required
                fullWidth
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Input
                label="Address"
                placeholder="Enter full address"
                value={formData.address}
                onChange={handleInputChange('address')}
                fullWidth
              />
            </Grid>
          </Grid>
        </Box>
      </FormSection>
    </Box>
  );

  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto', p: 3 }}>
      <StyledPaper>
        <FormHeader>
          <Typography className="header-title">
            <Add />
            {title}
          </Typography>
          <Box className="header-actions">
            <Button
              variant="outlined"
              startIcon={<ArrowBack />}
              onClick={onCancel}
            >
              Back
            </Button>
          </Box>
        </FormHeader>

        {showSteps && steps.length > 0 ? (
          <Stepper activeStep={currentStep} orientation="vertical">
            {steps.map((step, index) => (
              <Step key={step.label}>
                <StepLabel>{step.label}</StepLabel>
                <StepContent>
                  {step.content}
                  <Box sx={{ mb: 2, mt: 2 }}>
                    <Button
                      variant="contained"
                      onClick={() => onStepChange(index + 1)}
                      sx={{ mr: 1 }}
                    >
                      {index === steps.length - 1 ? 'Finish' : 'Continue'}
                    </Button>
                    {index > 0 && (
                      <Button onClick={() => onStepChange(index - 1)}>
                        Back
                      </Button>
                    )}
                  </Box>
                </StepContent>
              </Step>
            ))}
          </Stepper>
        ) : (
          <Box component="form" onSubmit={handleSubmit}>
            {renderFormContent()}
          </Box>
        )}

        <FormActions>
          <Box className="left-actions">
            <Button
              variant="outlined"
              onClick={onCancel}
              disabled={loading}
            >
              Cancel
            </Button>
          </Box>
          <Box className="right-actions">
            <Button
              variant="contained"
              color="lightBlue"
              onClick={handleSubmit}
              loading={loading}
              startIcon={<Save />}
            >
              Save Company
            </Button>
          </Box>
        </FormActions>
      </StyledPaper>
    </Box>
  );
};

export default PageForm;
