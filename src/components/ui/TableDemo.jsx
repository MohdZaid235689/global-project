import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Chip,
  Alert,
  Snackbar,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Search, FilterList, Add, Download } from '@mui/icons-material';
import { Button as CustomButton, Input, Selector } from './index';
import Table from './Table';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: 24,
  borderRadius: 16,
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  border: `1px solid ${theme.palette.grey[200]}`,
}));

const TableHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 24,
  paddingBottom: 16,
  borderBottom: `2px solid ${theme.palette.primary.main}`,
  '& .header-title': {
    fontSize: '1.5rem',
    fontWeight: 600,
    color: theme.palette.text.primary,
  },
  '& .header-actions': {
    display: 'flex',
    gap: 12,
  },
}));

const FilterSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 16,
  marginBottom: 24,
  padding: 16,
  backgroundColor: theme.palette.grey[50],
  borderRadius: 12,
  border: `1px solid ${theme.palette.grey[200]}`,
  flexWrap: 'wrap',
}));

const TableDemo = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('owner');
  const [sortDirection, setSortDirection] = useState('asc');
  const [selectedRows, setSelectedRows] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  // Sample data matching your reference image
  const sampleData = [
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
      companyName: 'Micro Design',
      owner: 'Michael Morris',
      industryType: 'Chemical Industries',
      rating: 4.0,
      location: 'Windhoek, Namibia',
      logo: 'MD',
      logoColor: '#e3f7ed',
    },
    {
      id: 5,
      companyName: 'Zoetic Fashion',
      owner: 'Mary Cousar',
      industryType: 'Financial Services',
      rating: 2.7,
      location: 'Brasilia, Brazil',
      logo: 'ZF',
      logoColor: '#2e7d32',
    },
    {
      id: 6,
      companyName: 'Digitech Galaxy',
      owner: 'James Price',
      industryType: 'Telecommunications Services',
      rating: 4.4,
      location: 'Bogota, Colombia',
      logo: 'DG',
      logoColor: '#ed6c02',
    },
    {
      id: 7,
      companyName: 'Force Medicines',
      owner: 'Alexis Clarke',
      industryType: 'Health Services',
      rating: 3.2,
      location: 'Phoenix, USA',
      logo: 'FM',
      logoColor: '#d32f2f',
    },
    {
      id: 8,
      companyName: 'Tech Solutions',
      owner: 'Glen Matney',
      industryType: 'Computer Industry',
      rating: 3.1,
      location: 'Toronto, Canada',
      logo: 'TS',
      logoColor: '#0288d1',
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
          'Telecommunications Services': 'secondary',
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

  const handleSort = (columnId, direction) => {
    setSortBy(columnId);
    setSortDirection(direction);
    setSnackbarMessage(`Sorted by ${columnId} (${direction})`);
    setSnackbarOpen(true);
  };

  const handleSelect = (rowId, checked) => {
    if (checked) {
      setSelectedRows([...selectedRows, rowId]);
    } else {
      setSelectedRows(selectedRows.filter(id => id !== rowId));
    }
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedRows(sampleData.map(row => row.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleActionClick = (action, rowData) => {
    setSnackbarMessage(`${action} action clicked for ${rowData.companyName}`);
    setSnackbarOpen(true);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (newRowsPerPage) => {
    setRowsPerPage(newRowsPerPage);
    setPage(0);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const filteredData = sampleData.filter(row =>
    row.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.industryType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedData = [...filteredData].sort((a, b) => {
    const aValue = a[sortBy];
    const bValue = b[sortBy];
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortDirection === 'asc' 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }
    
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    }
    
    return 0;
  });

  const paginatedData = sortedData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box sx={{ maxWidth: 1400, mx: 'auto', p: 3 }}>
      <StyledPaper>
        <TableHeader>
          <Typography className="header-title">
            Company Management
          </Typography>
          <Box className="header-actions">
            <CustomButton
              variant="outlined"
              color="secondary"
              startIcon={<FilterList />}
              size="small"
            >
              Filters
            </CustomButton>
            <CustomButton
              variant="contained"
              color="lightBlue"
              startIcon={<Add />}
              size="small"
            >
              Import
            </CustomButton>
            <CustomButton
              variant="outlined"
              color="primary"
              startIcon={<Download />}
              size="small"
            >
              Export
            </CustomButton>
          </Box>
        </TableHeader>

        <FilterSection>
          <TextField
            placeholder="Search for company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            size="small"
            sx={{ minWidth: 300 }}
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
        </FilterSection>

        <Table
          columns={columns}
          data={paginatedData}
          onSort={handleSort}
          onSelect={handleSelect}
          onSelectAll={handleSelectAll}
          selectedRows={selectedRows}
          sortBy={sortBy}
          sortDirection={sortDirection}
          onActionClick={handleActionClick}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsPerPageChange}
          totalRows={filteredData.length}
        />

        <Alert severity="info" sx={{ mt: 3 }}>
          <Typography variant="body2">
            <strong>Table Features:</strong> Light blue header matching your design, 
            sortable columns, row selection, action buttons (call, message, view, edit, delete), 
            company logos with custom colors, rating display with stars, and pagination.
          </Typography>
        </Alert>
      </StyledPaper>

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

export default TableDemo;
