import React, { useState } from 'react';
import { TextField, InputAdornment, IconButton, FormControl, InputLabel, OutlinedInput, FormHelperText } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Visibility, VisibilityOff } from '@mui/icons-material';

const StyledTextField = styled(TextField)(({ theme, variant, size }) => ({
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
  '& .MuiOutlinedInput-input': {
    padding: size === 'small' ? '8px 12px' : '12px 14px',
    fontSize: '0.875rem',
    '&::placeholder': {
      color: theme.palette.text.disabled,
      opacity: 1,
    },
  },
  '& .MuiFormHelperText-root': {
    fontSize: '0.75rem',
    marginTop: 4,
    marginLeft: 0,
  },
}));

const StyledFormControl = styled(FormControl)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.shape.borderRadius,
    transition: 'all 0.2s ease-in-out',
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.palette.primary.main,
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderWidth: 2,
    },
  },
  '& .MuiInputLabel-root': {
    fontSize: '0.875rem',
  },
  '& .MuiOutlinedInput-input': {
    padding: '12px 14px',
    fontSize: '0.875rem',
  },
}));

const Input = ({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  variant = 'outlined',
  size = 'medium',
  fullWidth = true,
  disabled = false,
  required = false,
  error = false,
  helperText,
  startAdornment,
  endAdornment,
  multiline = false,
  rows = 1,
  maxRows,
  minRows,
  autoFocus = false,
  autoComplete,
  name,
  id,
  sx = {},
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const handlePasswordToggle = () => {
    setShowPassword(!showPassword);
  };

  const getInputType = () => {
    if (type === 'password') {
      return showPassword ? 'text' : 'password';
    }
    return type;
  };

  const getEndAdornment = () => {
    if (type === 'password') {
      return (
        <InputAdornment position="end">
          <IconButton
            aria-label="toggle password visibility"
            onClick={handlePasswordToggle}
            edge="end"
          >
            {showPassword ? <VisibilityOff /> : <Visibility />}
          </IconButton>
        </InputAdornment>
      );
    }
    return endAdornment;
  };

  const inputProps = {
    label,
    placeholder,
    value,
    onChange,
    variant,
    size,
    fullWidth,
    disabled,
    required,
    error,
    helperText,
    multiline,
    rows,
    maxRows,
    minRows,
    autoFocus,
    autoComplete,
    name,
    id,
    type: getInputType(),
    InputProps: {
      startAdornment,
      endAdornment: getEndAdornment(),
    },
    sx,
    ...props,
  };

  return <StyledTextField {...inputProps} />;
};

// Specialized Input components
export const PasswordInput = (props) => <Input type="password" {...props} />;

export const EmailInput = (props) => <Input type="email" {...props} />;

export const NumberInput = (props) => <Input type="number" {...props} />;

export const SearchInput = (props) => <Input type="search" {...props} />;

export const TextArea = (props) => <Input multiline rows={4} {...props} />;

export default Input;
