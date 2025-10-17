import React, { useState } from 'react';
import { Box, Typography, Grid, Paper, Divider, Link } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { 
  Button, 
  AddButton,
  SaveButton,
  UpdateButton,
  FilterButton,
  ImportButton,
  MoreOptionsButton,
  Breadcrumb, 
  Input, 
  PasswordInput, 
  EmailInput, 
  NumberInput, 
  SearchInput, 
  TextArea,
  Selector, 
  MultiSelect, 
  SingleSelect, 
  CountrySelect, 
  StatusSelect,
  Chip, 
  AvatarChip, 
  IconChip, 
  DeletableChip, 
  ClickableChip, 
  StatusChip, 
  TagChip, 
  FilterChip 
} from './index';
import { 
  Home, 
  Person, 
  Settings, 
  Dashboard, 
  Delete, 
  Edit, 
  Add,
  Star,
  Favorite,
  CheckCircle,
  Error,
  Warning,
  Info
} from '@mui/icons-material';

const ComponentDemo = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState('');
  const [selectValue, setSelectValue] = useState('');
  const [multiSelectValue, setMultiSelectValue] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleButtonClick = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  const breadcrumbItems = [
    { label: 'Dashboard', href: '/dashboard', icon: <Dashboard /> },
    { label: 'Users', href: '/users', icon: <Person /> },
    { label: 'Profile', href: '/profile' },
  ];

  const selectOptions = [
    { value: 'option1', label: 'Option 1', icon: <Star /> },
    { value: 'option2', label: 'Option 2', icon: <Favorite /> },
    { value: 'option3', label: 'Option 3', icon: <Settings /> },
  ];

  const handleChipDelete = (chipToDelete) => {
    console.log('Delete chip:', chipToDelete);
  };

  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom>
        UI Components Demo
      </Typography>

      {/* Navigation to other demos */}
      <Paper sx={{ p: 3, mb: 3, backgroundColor: 'primary.light', color: 'white' }}>
        <Typography variant="h6" gutterBottom>
          🚀 Complete Demo Pages
        </Typography>
        <Typography variant="body2" sx={{ mb: 2 }}>
          Check out these comprehensive demo pages that showcase all components working together:
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            color="secondary"
            onClick={() => navigate('/companies-demo')}
            sx={{ backgroundColor: 'white', color: 'primary.main', '&:hover': { backgroundColor: 'grey.100' } }}
          >
            🏢 Companies Demo
          </Button>
          <Button
            variant="contained"
            color="secondary"
            onClick={() => navigate('/form-demo')}
            sx={{ backgroundColor: 'white', color: 'primary.main', '&:hover': { backgroundColor: 'grey.100' } }}
          >
            📝 Form Demo
          </Button>
          <Button
            variant="contained"
            color="secondary"
            onClick={() => navigate('/table-demo')}
            sx={{ backgroundColor: 'white', color: 'primary.main', '&:hover': { backgroundColor: 'grey.100' } }}
          >
            📊 Table Demo
          </Button>
        </Box>
      </Paper>
      
      <Grid container spacing={3}>
        {/* Buttons Section */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Buttons
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
              <Button variant="contained" color="primary">
                Primary (#2596be)
              </Button>
              <Button variant="contained" color="secondary">
                Secondary (#f06548)
              </Button>
              <Button variant="contained" color="lightBlue">
                Light Blue (#e3f7ed)
              </Button>
              <Button variant="contained" color="lightCyan">
                Light Cyan (#67bed9)
              </Button>
              <Button variant="contained" color="info">
                Info (#67bed9)
              </Button>
              <Button variant="contained" color="success">
                Success
              </Button>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
              <Button variant="outlined" color="primary">
                Outlined Primary
              </Button>
              <Button variant="outlined" color="secondary">
                Outlined Secondary
              </Button>
              <Button variant="outlined" color="lightBlue">
                Outlined Light Blue
              </Button>
              <Button variant="outlined" color="lightCyan">
                Outlined Light Cyan
              </Button>
              <Button variant="text" color="primary">
                Text Primary
              </Button>
              <Button variant="text" color="secondary">
                Text Secondary
              </Button>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
              <Button size="small" variant="contained">
                Small
              </Button>
              <Button size="medium" variant="contained">
                Medium
              </Button>
              <Button size="large" variant="contained">
                Large
              </Button>
            </Box>
            <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
              Specialized Button Components (Global Usage)
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
              <AddButton>
                Add Company
              </AddButton>
              <FilterButton />
              <ImportButton />
              <MoreOptionsButton />
              <SaveButton />
              <UpdateButton />
            </Box>
            
            <Typography variant="h6" gutterBottom>
              Custom Colors (Your Specified Colors)
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
              <Button variant="contained" color="primary" startIcon={<Add />}>
                Add Company (#2596be)
              </Button>
              <Button variant="contained" color="secondary" startIcon={<Settings />}>
                Filters (#f06548)
              </Button>
              <Button variant="contained" color="lightBlue">
                Import (#e3f7ed)
              </Button>
              <Button variant="contained" color="lightCyan">
                More Options (#67bed9)
              </Button>
            </Box>
            
            <Typography variant="h6" gutterBottom>
              Interactive Features
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button 
                variant="contained" 
                loading={loading}
                onClick={handleButtonClick}
              >
                Loading Button
              </Button>
              <Button variant="contained" disabled>
                Disabled
              </Button>
              <Button variant="contained" startIcon={<Add />}>
                With Icon
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Breadcrumb Section */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Breadcrumbs
            </Typography>
            <Breadcrumb items={breadcrumbItems} />
            <Breadcrumb 
              items={breadcrumbItems} 
              showHome={false}
              separator=">"
            />
          </Paper>
        </Grid>

        {/* Input Fields Section */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Input Fields
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Input
                label="Standard Input"
                placeholder="Enter text here"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <EmailInput
                label="Email Input"
                placeholder="Enter email"
              />
              <PasswordInput
                label="Password Input"
                placeholder="Enter password"
              />
              <NumberInput
                label="Number Input"
                placeholder="Enter number"
              />
              <SearchInput
                label="Search Input"
                placeholder="Search..."
              />
              <TextArea
                label="Text Area"
                placeholder="Enter long text"
                rows={3}
              />
            </Box>
          </Paper>
        </Grid>

        {/* Selectors Section */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Selectors
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <SingleSelect
                label="Single Select"
                value={selectValue}
                onChange={setSelectValue}
                options={selectOptions}
                placeholder="Choose an option"
              />
              <MultiSelect
                label="Multi Select"
                value={multiSelectValue}
                onChange={setMultiSelectValue}
                options={selectOptions}
                placeholder="Choose multiple options"
              />
              <CountrySelect
                label="Country Select"
                placeholder="Select country"
              />
              <StatusSelect
                label="Status Select"
                placeholder="Select status"
              />
            </Box>
          </Paper>
        </Grid>

        {/* Chips Section */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
              Chips
            </Typography>
            
            <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
              Basic Chips
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
              <Chip label="Default" />
              <Chip label="Primary" color="primary" />
              <Chip label="Secondary" color="secondary" />
              <Chip label="Success" color="success" />
              <Chip label="Warning" color="warning" />
              <Chip label="Error" color="error" />
              <Chip label="Info" color="info" />
            </Box>

            <Typography variant="h6" gutterBottom>
              Variants
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
              <Chip label="Filled" variant="filled" color="primary" />
              <Chip label="Outlined" variant="outlined" color="primary" />
            </Box>

            <Typography variant="h6" gutterBottom>
              Sizes
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2, alignItems: 'center' }}>
              <Chip label="Small" size="small" color="primary" />
              <Chip label="Medium" size="medium" color="primary" />
              <Chip label="Large" size="large" color="primary" />
            </Box>

            <Typography variant="h6" gutterBottom>
              Specialized Chips
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
              <AvatarChip 
                label="Avatar Chip" 
                src="https://via.placeholder.com/40" 
                alt="Avatar"
              />
              <IconChip 
                label="Icon Chip" 
                icon={<Star />}
                color="primary"
              />
              <DeletableChip 
                label="Deletable" 
                onDelete={handleChipDelete}
                color="secondary"
              />
              <ClickableChip 
                label="Clickable" 
                onClick={() => console.log('Chip clicked')}
                color="success"
              />
            </Box>

            <Typography variant="h6" gutterBottom>
              Status Chips
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
              <StatusChip status="Active" />
              <StatusChip status="Inactive" />
              <StatusChip status="Pending" />
              <StatusChip status="Completed" />
            </Box>

            <Typography variant="h6" gutterBottom>
              Tag & Filter Chips
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <TagChip tag="React" />
              <TagChip tag="JavaScript" />
              <TagChip tag="Material-UI" />
              <FilterChip 
                filter="Category: Web" 
                onRemove={() => console.log('Filter removed')}
              />
              <FilterChip 
                filter="Status: Active" 
                onRemove={() => console.log('Filter removed')}
              />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ComponentDemo;
