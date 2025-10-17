import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  Avatar,
  IconButton,
  Grid,
  Paper,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Close, CameraAlt, Add } from '@mui/icons-material';
import { Button, Input, Selector } from '../ui';

const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    borderRadius: 16,
    minWidth: 500,
    maxWidth: 600,
    boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
  },
}));

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '24px 24px 16px 24px',
  borderBottom: `1px solid ${theme.palette.grey[200]}`,
  '& .MuiTypography-root': {
    fontSize: '1.5rem',
    fontWeight: 600,
    color: theme.palette.text.primary,
  },
}));

const StyledDialogContent = styled(DialogContent)(({ theme }) => ({
  padding: '24px',
  '&::-webkit-scrollbar': {
    width: 6,
  },
  '&::-webkit-scrollbar-track': {
    background: theme.palette.grey[100],
    borderRadius: 3,
  },
  '&::-webkit-scrollbar-thumb': {
    background: theme.palette.grey[300],
    borderRadius: 3,
  },
}));

const StyledDialogActions = styled(DialogActions)(({ theme }) => ({
  padding: '16px 24px 24px 24px',
  gap: 12,
  '& .MuiButton-root': {
    minWidth: 100,
  },
}));

const LogoUploadSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  marginBottom: 24,
  '& .logo-container': {
    position: 'relative',
    marginBottom: 8,
  },
  '& .logo-avatar': {
    width: 80,
    height: 80,
    backgroundColor: theme.palette.grey[100],
    border: `2px dashed ${theme.palette.grey[300]}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
    color: theme.palette.grey[500],
  },
  '& .camera-icon': {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: theme.palette.primary.main,
    color: 'white',
    width: 24,
    height: 24,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: theme.palette.primary.dark,
    },
  },
  '& .logo-label': {
    fontSize: '0.875rem',
    color: theme.palette.text.secondary,
    fontWeight: 500,
  },
}));

const FormSection = styled(Box)(({ theme }) => ({
  '& .section-title': {
    fontSize: '1rem',
    fontWeight: 600,
    color: theme.palette.text.primary,
    marginBottom: 16,
    paddingBottom: 8,
    borderBottom: `2px solid ${theme.palette.primary.main}`,
  },
}));

const DialogForm = ({
  open = false,
  onClose,
  title = 'Add Company',
  onSubmit,
  initialData = {},
  loading = false,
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
    ...initialData,
  });

  const industryOptions = [
    { value: '', label: 'Select industry type' },
    { value: 'computer', label: 'Computer Industry' },
    { value: 'chemical', label: 'Chemical Industries' },
    { value: 'health', label: 'Health Services' },
    { value: 'telecommunications', label: 'Telecommunications Services' },
    { value: 'textiles', label: 'Textiles: Clothing, Footwear' },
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

  const handleClose = () => {
    setFormData({
      name: '',
      ownerName: '',
      rating: '',
      location: '',
      website: '',
      since: '',
      industryType: '',
    });
    onClose();
  };

  return (
    <StyledDialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      {...props}
    >
      <StyledDialogTitle>
        <Typography variant="h6">{title}</Typography>
        <IconButton onClick={handleClose} size="small">
          <Close />
        </IconButton>
      </StyledDialogTitle>

      <StyledDialogContent>
        <Box component="form" onSubmit={handleSubmit}>
          {/* Company Logo Section */}
          <LogoUploadSection>
            <Box className="logo-container">
              <Avatar className="logo-avatar">
                <Add />
              </Avatar>
              <IconButton className="camera-icon" size="small">
                <CameraAlt fontSize="small" />
              </IconButton>
            </Box>
            <Typography className="logo-label">Company Logo</Typography>
          </LogoUploadSection>

          {/* Form Fields */}
          <FormSection>
            <Typography className="section-title">Company Information</Typography>
            
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Input
                  label="Name"
                  placeholder="Enter company name"
                  value={formData.name}
                  onChange={handleInputChange('name')}
                  required
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Input
                  label="Owner Name"
                  placeholder="Enter owner name"
                  value={formData.ownerName}
                  onChange={handleInputChange('ownerName')}
                  required
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Input
                  label="Rating"
                  placeholder="Enter rating"
                  value={formData.rating}
                  onChange={handleInputChange('rating')}
                  type="number"
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Input
                  label="Location"
                  placeholder="Enter location"
                  value={formData.location}
                  onChange={handleInputChange('location')}
                  required
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Input
                  label="Website"
                  placeholder="Enter website"
                  value={formData.website}
                  onChange={handleInputChange('website')}
                  type="url"
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Input
                  label="Since"
                  placeholder="Enter since"
                  value={formData.since}
                  onChange={handleInputChange('since')}
                  type="date"
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Selector
                  label="Industry Type"
                  value={formData.industryType}
                  onChange={handleSelectChange('industryType')}
                  options={industryOptions}
                  placeholder="Select industry type"
                  required
                />
              </Grid>
            </Grid>
          </FormSection>
        </Box>
      </StyledDialogContent>

      <StyledDialogActions>
        <Button
          variant="outlined"
          onClick={handleClose}
          disabled={loading}
        >
          Close
        </Button>
        <Button
          variant="contained"
          color="lightBlue"
          onClick={handleSubmit}
          loading={loading}
          startIcon={<Add />}
        >
          Add Company
        </Button>
      </StyledDialogActions>
    </StyledDialog>
  );
};

export default DialogForm;
