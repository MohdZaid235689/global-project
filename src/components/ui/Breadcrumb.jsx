import React from 'react';
import { Breadcrumbs as MuiBreadcrumbs, Link, Typography, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import { NavigateNext, Home } from '@mui/icons-material';

const StyledBreadcrumbs = styled(MuiBreadcrumbs)(({ theme }) => ({
  '& .MuiBreadcrumbs-separator': {
    margin: '0 8px',
    color: theme.palette.text.secondary,
  },
  '& .MuiBreadcrumbs-li': {
    display: 'flex',
    alignItems: 'center',
  },
}));

const StyledLink = styled(Link)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  textDecoration: 'none',
  color: theme.palette.primary.main,
  fontSize: '0.875rem',
  fontWeight: 500,
  transition: 'color 0.2s ease',
  '&:hover': {
    color: theme.palette.primary.dark,
    textDecoration: 'underline',
  },
}));

const StyledTypography = styled(Typography)(({ theme }) => ({
  fontSize: '0.875rem',
  color: theme.palette.text.secondary,
  fontWeight: 500,
}));

const Breadcrumb = ({
  items = [],
  separator = <NavigateNext fontSize="small" />,
  showHome = true,
  homeIcon = <Home fontSize="small" />,
  homeText = 'Home',
  homeHref = '/',
  maxItems = 8,
  sx = {},
  ...props
}) => {
  const breadcrumbItems = showHome 
    ? [{ label: homeText, href: homeHref, icon: homeIcon }, ...items]
    : items;

  return (
    <Box sx={{ mb: 2, ...sx }}>
      <StyledBreadcrumbs
        separator={separator}
        maxItems={maxItems}
        {...props}
      >
        {breadcrumbItems.map((item, index) => {
          const isLast = index === breadcrumbItems.length - 1;
          
          if (isLast) {
            return (
              <StyledTypography key={index} color="text.secondary">
                {item.icon && <Box component="span" sx={{ mr: 0.5, display: 'flex', alignItems: 'center' }}>{item.icon}</Box>}
                {item.label}
              </StyledTypography>
            );
          }

          return (
            <StyledLink
              key={index}
              href={item.href}
              onClick={item.onClick}
              underline="hover"
            >
              {item.icon && <Box component="span" sx={{ mr: 0.5, display: 'flex', alignItems: 'center' }}>{item.icon}</Box>}
              {item.label}
            </StyledLink>
          );
        })}
      </StyledBreadcrumbs>
    </Box>
  );
};

export default Breadcrumb;
