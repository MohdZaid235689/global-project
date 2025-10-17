import React from 'react';
import { Chip as MuiChip, Avatar, Box } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledChip = styled(MuiChip)(({ theme, variant, color, size }) => ({
  borderRadius: 16,
  fontWeight: 500,
  transition: 'all 0.2s ease-in-out',
  '&:hover': {
    transform: 'translateY(-1px)',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  ...(variant === 'filled' && {
    '&.MuiChip-colorPrimary': {
      backgroundColor: theme.palette.primary.main,
      color: theme.palette.primary.contrastText,
    },
    '&.MuiChip-colorSecondary': {
      backgroundColor: theme.palette.secondary.main,
      color: theme.palette.secondary.contrastText,
    },
    '&.MuiChip-colorSuccess': {
      backgroundColor: theme.palette.success.main,
      color: theme.palette.success.contrastText,
    },
    '&.MuiChip-colorWarning': {
      backgroundColor: theme.palette.warning.main,
      color: theme.palette.warning.contrastText,
    },
    '&.MuiChip-colorError': {
      backgroundColor: theme.palette.error.main,
      color: theme.palette.error.contrastText,
    },
    '&.MuiChip-colorInfo': {
      backgroundColor: theme.palette.info.main,
      color: theme.palette.info.contrastText,
    },
  }),
  ...(variant === 'outlined' && {
    borderWidth: 2,
    '&:hover': {
      borderWidth: 2,
    },
  }),
  ...(size === 'small' && {
    height: 24,
    fontSize: '0.75rem',
    '& .MuiChip-avatar': {
      width: 18,
      height: 18,
      fontSize: '0.75rem',
    },
    '& .MuiChip-icon': {
      fontSize: '1rem',
    },
  }),
  ...(size === 'medium' && {
    height: 32,
    fontSize: '0.875rem',
    '& .MuiChip-avatar': {
      width: 24,
      height: 24,
      fontSize: '0.875rem',
    },
    '& .MuiChip-icon': {
      fontSize: '1.25rem',
    },
  }),
  ...(size === 'large' && {
    height: 40,
    fontSize: '1rem',
    '& .MuiChip-avatar': {
      width: 32,
      height: 32,
      fontSize: '1rem',
    },
    '& .MuiChip-icon': {
      fontSize: '1.5rem',
    },
  }),
}));

const Chip = ({
  label,
  variant = 'filled',
  color = 'default',
  size = 'medium',
  avatar,
  icon,
  onDelete,
  onClick,
  disabled = false,
  clickable = false,
  deletable = false,
  sx = {},
  ...props
}) => {
  const chipProps = {
    label,
    variant,
    color,
    size,
    avatar,
    icon,
    onDelete,
    onClick,
    disabled,
    clickable: clickable || !!onClick,
    sx,
    ...props,
  };

  return <StyledChip {...chipProps} />;
};

// Specialized Chip components
export const AvatarChip = ({ src, alt, ...props }) => (
  <Chip
    avatar={<Avatar src={src} alt={alt} />}
    {...props}
  />
);

export const IconChip = ({ icon, ...props }) => (
  <Chip
    icon={icon}
    {...props}
  />
);

export const DeletableChip = ({ onDelete, ...props }) => (
  <Chip
    onDelete={onDelete}
    {...props}
  />
);

export const ClickableChip = ({ onClick, ...props }) => (
  <Chip
    onClick={onClick}
    clickable
    {...props}
  />
);

// Status chips with predefined colors
export const StatusChip = ({ status, ...props }) => {
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
      case 'success':
      case 'completed':
        return 'success';
      case 'inactive':
      case 'error':
      case 'failed':
        return 'error';
      case 'pending':
      case 'warning':
      case 'processing':
        return 'warning';
      case 'info':
      case 'draft':
        return 'info';
      default:
        return 'default';
    }
  };

  return (
    <Chip
      label={status}
      color={getStatusColor(status)}
      size="small"
      {...props}
    />
  );
};

// Tag chips for categories
export const TagChip = ({ tag, ...props }) => (
  <Chip
    label={tag}
    variant="outlined"
    color="primary"
    size="small"
    {...props}
  />
);

// Filter chips
export const FilterChip = ({ filter, onRemove, ...props }) => (
  <Chip
    label={filter}
    variant="outlined"
    onDelete={onRemove}
    size="small"
    {...props}
  />
);

export default Chip;
