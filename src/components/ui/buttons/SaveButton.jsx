import React from 'react';
import { Save } from '@mui/icons-material';
import Button from './Button';

const SaveButton = ({
  children = 'Save',
  variant = 'contained',
  color = 'primary',
  size = 'medium',
  onClick,
  disabled = false,
  loading = false,
  fullWidth = false,
  sx = {},
  ...props
}) => {
  return (
    <Button
      variant={variant}
      color={color}
      size={size}
      startIcon={<Save />}
      onClick={onClick}
      disabled={disabled}
      loading={loading}
      fullWidth={fullWidth}
      sx={{
        fontWeight: 500,
        textTransform: 'none',
        borderRadius: 2,
        px: 3,
        py: 1.5,
        ...sx
      }}
      {...props}
    >
      {children}
    </Button>
  );
};

export default SaveButton;
