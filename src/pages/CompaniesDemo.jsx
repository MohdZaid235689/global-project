import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Fab,
  Chip,
  Alert,
  Snackbar,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { 
  Search, 
  FilterList, 
  Add, 
  MoreVert, 
  Settings,
  Phone,
  Message,
  Visibility,
  Edit,
  Delete,
  Star,
} from '@mui/icons-material';
import { 
  Breadcrumb, 
  Table, 
  DialogForm, 
  PageForm,
  AddButton,
  FilterButton,
  ImportButton,
  MoreOptionsButton,
  Button
} from '../components/ui';
import LayoutComponent from '../layout/LayoutComponent';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: 24,
  borderRadius: 16,
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  border: `1px solid ${theme.palette.layout.border}`,
  backgroundColor: theme.palette.layout.paper,
}));

const PageHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 24,
  '& .page-title': {
    fontSize: '1.5rem',
    fontWeight: 500,
    color: theme.palette.layout.text.primary,
  },
  '& .breadcrumb-container': {
    display: 'flex',
    alignItems: 'center',
  },
}));

const ActionSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 24,
  gap: 16,
  flexWrap: 'wrap',
}));

const SearchSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 16,
  marginBottom: 24,
  padding: 16,
  backgroundColor: theme.palette.layout.background,
  borderRadius: 12,
  border: `1px solid ${theme.palette.layout.border}`,
  flexWrap: 'wrap',
}));

const StyledFab = styled(Fab)(({ theme }) => ({
  position: 'fixed',
  bottom: 24,
  right: 24,
  backgroundColor: theme.palette.primary.main,
  color: 'white',
  '&:hover': {
    backgroundColor: theme.palette.primary.dark,
    transform: 'scale(1.05)',
  },
  transition: 'all 0.2s ease-in-out',
}));

const CompaniesDemo = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [pageFormOpen, setPageFormOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('owner');
  const [selectedRows, setSelectedRows] = useState([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  // Sample data matching the image
  const companiesData = [
    {
      id: 1,
      companyName: 'Syntyce Solutions',
      owner: 'Herbert Stokes',
      industryType: 'Health Services',
      rating: 2.9,
      location: 'Berlin, Germany',
      logo: 'SS',
      logoColor: '#2596be',
    },
    {
      id: 2,
      companyName: 'Moetic Fashion',
      owner: 'Timothy Smith',
      industryType: 'Textiles: Clothing, Footwear',
      rating: 4.9,
      location: 'Damascus, Syria',
      logo: 'MF',
      logoColor: '#f06548',
    },
    {
      id: 3,
      companyName: 'Meta4Systems',
      owner: 'Nancy Martino',
      industryType: 'Computer Industry',
      rating: 3.3,
      location: 'London, UK',
      logo: 'M4',
      logoColor: '#67bed9',
    },
    {
      id: 4,
      companyName: 'Syntyce Solutions',
      owner: 'Michael Morris',
      industryType: 'Chemical Industries',
      rating: 4.0,
      location: 'Damascus, Syria',
      logo: 'SM',
      logoColor: '#e3f7ed',
    },
    {
      id: 5,
      companyName: 'Micro Design',
      owner: 'Mary Cousar',
      industryType: 'Financial Services',
      rating: 2.7,
      location: 'Windhoek, Namibia',
      logo: 'MD',
      logoColor: '#2e7d32',
    },
    {
      id: 6,
      companyName: 'Zoetic Fashion',
      owner: 'James Price',
      industryType: 'Textiles: Clothing, Footwear',
      rating: 4.4,
      location: 'Brasilia, Brazil',
      logo: 'ZF',
      logoColor: '#ed6c02',
    },
  ];

  const columns = [
    {
      id: 'companyName',
      label: 'Company Name',
      field: 'companyName',
      type: 'company',
      sortable: true,
      getLogoText: (row) => row.logo,
      getLogoColor: (row) => row.logoColor,
    },
    {
      id: 'owner',
      label: 'Owner',
      field: 'owner',
      sortable: true,
    },
    {
      id: 'industryType',
      label: 'Industry Type',
      field: 'industryType',
      type: 'chip',
      sortable: true,
      getChipColor: (row) => {
        const colors = {
          'Health Services': 'error',
          'Textiles: Clothing, Footwear': 'warning',
          'Computer Industry': 'primary',
          'Chemical Industries': 'success',
          'Financial Services': 'info',
        };
        return colors[row.industryType] || 'default';
      },
    },
    {
      id: 'rating',
      label: 'Rating',
      field: 'rating',
      type: 'rating',
      sortable: true,
      align: 'center',
    },
    {
      id: 'location',
      label: 'Location',
      field: 'location',
      sortable: true,
    },
    {
      id: 'actions',
      label: 'Action',
      type: 'actions',
      align: 'center',
    },
  ];

  const breadcrumbItems = [
    { label: 'CRM', href: '/crm' },
    { label: 'Companies', href: '/companies' },
  ];

  const handleDialogSubmit = (formData) => {
    console.log('Dialog Form Data:', formData);
    setSnackbarMessage('Company added successfully via dialog!');
    setSnackbarOpen(true);
    setDialogOpen(false);
  };

  const handlePageFormSubmit = (formData) => {
    console.log('Page Form Data:', formData);
    setSnackbarMessage('Company added successfully via page form!');
    setSnackbarOpen(true);
    setPageFormOpen(false);
  };

  const handleActionClick = (action, rowData) => {
    const actionMessages = {
      call: `Calling ${rowData.companyName}`,
      message: `Messaging ${rowData.companyName}`,
      view: `Viewing ${rowData.companyName}`,
      edit: `Editing ${rowData.companyName}`,
      delete: `Deleting ${rowData.companyName}`,
    };
    setSnackbarMessage(actionMessages[action] || 'Action performed');
    setSnackbarOpen(true);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const filteredData = companiesData.filter(row =>
    row.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.industryType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box sx={{ maxWidth: 1400, mx: 'auto' }}>
      {/* Page Header */}
      <PageHeader>
        <Typography className="page-title">
          COMPANIES
        </Typography>
        <Box className="breadcrumb-container">
          <Breadcrumb items={breadcrumbItems} showHome={false} />
        </Box>
      </PageHeader>

      {/* Action Buttons Section */}
      <ActionSection>
        <AddButton
          onClick={() => setDialogOpen(true)}
        >
          + Add Company
        </AddButton>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <FilterButton />
          <ImportButton />
          <MoreOptionsButton />
        </Box>
      </ActionSection>

      {/* Search and Sort Section */}
      <SearchSection>
        <TextField
          placeholder="Search for company..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          size="small"
          sx={{ minWidth: 300, flex: 1 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
        
        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Sort by:</InputLabel>
          <Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            label="Sort by:"
          >
            <MenuItem value="companyName">Company Name</MenuItem>
            <MenuItem value="owner">Owner</MenuItem>
            <MenuItem value="industryType">Industry Type</MenuItem>
            <MenuItem value="rating">Rating</MenuItem>
            <MenuItem value="location">Location</MenuItem>
          </Select>
        </FormControl>

        {selectedRows.length > 0 && (
          <Chip
            label={`${selectedRows.length} selected`}
            color="primary"
            variant="outlined"
            onDelete={() => setSelectedRows([])}
          />
        )}
      </SearchSection>

      {/* Companies Table */}
      <StyledPaper>
        <Table
          columns={columns}
          data={filteredData}
          onActionClick={handleActionClick}
          selectedRows={selectedRows}
          onSelect={(rowId, checked) => {
            if (checked) {
              setSelectedRows([...selectedRows, rowId]);
            } else {
              setSelectedRows(selectedRows.filter(id => id !== rowId));
            }
          }}
          onSelectAll={(checked) => {
            if (checked) {
              setSelectedRows(filteredData.map(row => row.id));
            } else {
              setSelectedRows([]);
            }
          }}
          sortBy={sortBy}
          sortDirection="asc"
          onSort={(columnId, direction) => {
            setSortBy(columnId);
            setSnackbarMessage(`Sorted by ${columnId} (${direction})`);
            setSnackbarOpen(true);
          }}
        />
      </StyledPaper>

      {/* Floating Action Button */}
      <StyledFab
        color="primary"
        aria-label="settings"
        onClick={() => {
          setSnackbarMessage('Settings clicked');
          setSnackbarOpen(true);
        }}
      >
        <Settings />
      </StyledFab>

      {/* Dialog Form */}
      <DialogForm
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleDialogSubmit}
        title="Add Company"
      />

      {/* Page Form */}
      {pageFormOpen && (
        <PageForm
          title="Add New Company"
          onSubmit={handlePageFormSubmit}
          onCancel={() => setPageFormOpen(false)}
        />
      )}

      {/* Demo Information */}
      <Box sx={{ mt: 4 }}>
        <Alert severity="info" sx={{ mb: 2 }}>
          <Typography variant="body2">
            Demo Features: This page showcases all the components we've built:
            <br />
            • Buttons: Add Company (primary), Filters (secondary), Import (lightBlue), More Options (lightCyan)
            <br />
            • Breadcrumb: CRM &gt; Companies navigation
            <br />
            • Table: Sortable columns with light blue header, company logos, rating stars, action buttons
            <br />
            • Dialog Form: Click "Add Company" to open modal form
            <br />
            • Chips: Industry type chips with colors, selection counter
            <br />
            • Floating Action Button: Settings button in bottom right
          </Typography>
        </Alert>
        
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <AddButton
            variant="outlined"
            onClick={() => setPageFormOpen(true)}
          >
            Open Page Form Demo
          </AddButton>
          <AddButton
            variant="outlined"
            onClick={() => setDialogOpen(true)}
          >
            Open Dialog Form Demo
          </AddButton>
        </Box>
      </Box>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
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

export default CompaniesDemo;
