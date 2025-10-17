import React from 'react';
import { FormControl, InputLabel, Select, MenuItem, FormHelperText, Chip, Box, OutlinedInput } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Check } from '@mui/icons-material';

const StyledFormControl = styled(FormControl)(({ theme, variant, size }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.shape.borderRadius,
    transition: 'all 0.2s ease-in-out',
    backgroundColor: variant === 'filled' ? theme.palette.grey[50] : 'transparent',
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.palette.primary.main,
      borderWidth: 2,
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderWidth: 2,
      borderColor: theme.palette.primary.main,
    },
    '&.Mui-error .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.palette.error.main,
    },
  },
  '& .MuiInputLabel-root': {
    fontSize: '0.875rem',
    fontWeight: 500,
    color: theme.palette.text.secondary,
    '&.Mui-focused': {
      color: theme.palette.primary.main,
    },
    '&.Mui-error': {
      color: theme.palette.error.main,
    },
  },
  '& .MuiSelect-select': {
    padding: size === 'small' ? '8px 12px' : '12px 14px',
    fontSize: '0.875rem',
  },
  '& .MuiFormHelperText-root': {
    fontSize: '0.75rem',
    marginTop: 4,
    marginLeft: 0,
  },
}));

const StyledMenuItem = styled(MenuItem)(({ theme }) => ({
  fontSize: '0.875rem',
  padding: '8px 16px',
  '&.Mui-selected': {
    backgroundColor: theme.palette.primary.light + '20',
    '&:hover': {
      backgroundColor: theme.palette.primary.light + '30',
    },
  },
}));

const Selector = ({
  label,
  value,
  onChange,
  options = [],
  multiple = false,
  disabled = false,
  required = false,
  error = false,
  helperText,
  placeholder = 'Select an option',
  fullWidth = true,
  size = 'medium',
  variant = 'outlined',
  renderValue,
  name,
  id,
  sx = {},
  ...props
}) => {
  const handleChange = (event) => {
    const selectedValue = event.target.value;
    onChange(selectedValue);
  };

  const defaultRenderValue = (selected) => {
    if (multiple) {
      return (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {selected.map((value) => {
            const option = options.find(opt => opt.value === value);
            return (
              <Chip
                key={value}
                label={option?.label || value}
                size="small"
                color="primary"
                variant="outlined"
              />
            );
          })}
        </Box>
      );
    } else {
      const option = options.find(opt => opt.value === selected);
      return option?.label || selected || placeholder;
    }
  };

  const menuProps = {
    PaperProps: {
      style: {
        maxHeight: 300,
        width: 250,
      },
    },
  };

  return (
    <StyledFormControl
      fullWidth={fullWidth}
      size={size}
      variant={variant}
      disabled={disabled}
      required={required}
      error={error}
      sx={sx}
    >
      <InputLabel id={id}>{label}</InputLabel>
      <Select
        labelId={id}
        value={value}
        onChange={handleChange}
        label={label}
        multiple={multiple}
        name={name}
        renderValue={renderValue || defaultRenderValue}
        MenuProps={menuProps}
        {...props}
      >
        {options.map((option) => (
          <StyledMenuItem key={option.value} value={option.value}>
            <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
              {option.icon && (
                <Box sx={{ mr: 1, display: 'flex', alignItems: 'center' }}>
                  {option.icon}
                </Box>
              )}
              <Box sx={{ flexGrow: 1 }}>{option.label}</Box>
              {multiple && value && value.includes(option.value) && (
                <Check fontSize="small" color="primary" />
              )}
            </Box>
          </StyledMenuItem>
        ))}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </StyledFormControl>
  );
};

// Specialized Selector components
export const MultiSelect = (props) => <Selector multiple {...props} />;

export const SingleSelect = (props) => <Selector multiple={false} {...props} />;

export const CountrySelect = (props) => {
  const countries = [
    { value: 'us', label: 'United States' },
    { value: 'ca', label: 'Canada' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'in', label: 'India' },
    { value: 'au', label: 'Australia' },
    { value: 'de', label: 'Germany' },
    { value: 'fr', label: 'France' },
    { value: 'jp', label: 'Japan' },
  ];
  return <Selector options={countries} {...props} />;
};

export const StatusSelect = (props) => {
  const statuses = [
    { value: 'active', label: 'Active', color: 'success' },
    { value: 'inactive', label: 'Inactive', color: 'error' },
    { value: 'pending', label: 'Pending', color: 'warning' },
    { value: 'draft', label: 'Draft', color: 'info' },
  ];
  return <Selector options={statuses} {...props} />;
};

export default Selector;
