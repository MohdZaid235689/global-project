import React from 'react';
import { Button as MuiButton, CircularProgress } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledButton = styled(MuiButton)(({ theme, variant, size, fullWidth, color }) => {
  const baseStyles = {
    borderRadius: theme.shape.borderRadius,
    textTransform: 'none',
    fontWeight: 500,
    transition: 'all 0.3s ease-in-out',
    position: 'relative',
    overflow: 'hidden',
  };

  // Handle custom colors
  if (color === 'lightBlue') {
    return {
      ...baseStyles,
      backgroundColor: theme.palette.custom.lightBlue,
      color: theme.palette.custom.lightBlueText,
      border: `1px solid ${theme.palette.custom.lightBlueText}`,
      '&:hover': {
        backgroundColor: theme.palette.custom.lightBlueText,
        color: '#ffffff',
        transform: 'translateY(-2px)',
        boxShadow: '0 6px 12px rgba(46, 125, 50, 0.3)',
      },
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: '-100%',
        width: '100%',
        height: '100%',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
        transition: 'left 0.5s',
      },
      '&:hover::before': {
        left: '100%',
      },
    };
  }

  if (color === 'lightCyan') {
    return {
      ...baseStyles,
      backgroundColor: theme.palette.custom.lightCyan,
      color: theme.palette.custom.lightCyanText,
      border: `1px solid ${theme.palette.custom.lightCyanText}`,
      '&:hover': {
        backgroundColor: theme.palette.custom.lightCyanText,
        color: '#ffffff',
        transform: 'translateY(-2px)',
        boxShadow: '0 6px 12px rgba(1, 87, 155, 0.3)',
      },
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: '-100%',
        width: '100%',
        height: '100%',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
        transition: 'left 0.5s',
      },
      '&:hover::before': {
        left: '100%',
      },
    };
  }

  // For standard colors, let Material-UI handle them and just add our custom styles
  return {
    ...baseStyles,
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: '-100%',
      width: '100%',
      height: '100%',
      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
      transition: 'left 0.5s',
    },
    '&:hover::before': {
      left: '100%',
    },
  };
});

const Button = ({
  children,
  variant = 'contained',
  color = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  fullWidth = false,
  startIcon,
  endIcon,
  onClick,
  type = 'button',
  sx = {},
  ...props
}) => {
  return (
    <StyledButton
      variant={variant}
      color={color}
      size={size}
      disabled={disabled || loading}
      fullWidth={fullWidth}
      startIcon={loading ? <CircularProgress size={16} color="inherit" /> : startIcon}
      endIcon={endIcon}
      onClick={onClick}
      type={type}
      sx={sx}
      {...props}
    >
      {loading ? 'Loading...' : children}
    </StyledButton>
  );
};

export default Button;
