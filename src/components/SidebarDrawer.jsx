import React from 'react';
import { styled } from '@mui/material/styles';
import MuiDrawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Box from '@mui/material/Box';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { useTheme } from '@mui/material/styles';
import { useNavigate, useLocation } from 'react-router-dom';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import LogoutIcon from '@mui/icons-material/Logout';
import {useMenuItems} from './MenuItems';

// Theme constants - now using theme colors
const getThemeColors = (theme) => ({
  primary: theme.palette.primary.main,
  primaryDark: theme.palette.primary.dark,
  background: {
    main: theme.palette.sidebar.background,
    secondary: theme.palette.sidebar.background,
    hover: theme.palette.sidebar.hover,
    active: theme.palette.sidebar.active,
  },
  text: {
    primary: theme.palette.sidebar.text,
    secondary: theme.palette.sidebar.text,
    tertiary: theme.palette.sidebar.text,
  },
  border: theme.palette.sidebar.border,
});

const drawerWidth = 260;

// Styled components using theme colors
const DrawerHeader = styled('div')(({ theme }) => {
  const colors = getThemeColors(theme);
  return {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(1, 2),
    minHeight: '64px',
    borderBottom: `1px solid ${colors.border}`,
    backgroundColor: colors.background.secondary,
  };
});

const openedMixin = (theme) => {
  const colors = getThemeColors(theme);
  return {
    width: drawerWidth,
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: 'hidden',
    backgroundColor: colors.background.main,
    borderRight: `1px solid ${colors.border}`,
  };
};

const closedMixin = (theme) => {
  const colors = getThemeColors(theme);
  return {
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    backgroundColor: colors.background.main,
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up('sm')]: {
      width: `calc(${theme.spacing(8)} + 1px)`,
    },
    borderRight: `1px solid ${colors.border}`,
  };
};

const StyledListItemButton = styled(ListItemButton)(({ theme, active }) => {
  const colors = getThemeColors(theme);
  return {
    margin: '4px 12px',
    borderRadius: '8px',
    minHeight: '48px',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    overflow: 'hidden',
    color: colors.text.primary,
    
    '&::before': {
      content: '""',
      position: 'absolute',
      left: 0,
      top: 0,
      height: '100%',
      width: '3px',
      backgroundColor: colors.primary,
      transform: active ? 'scaleY(1)' : 'scaleY(0)',
      transformOrigin: 'center',
      transition: 'transform 0.2s ease-in-out',
    },
    
    '&:hover': {
      backgroundColor: colors.background.hover,
      transform: 'translateX(2px)',
      '&::before': {
        transform: 'scaleY(1)',
      },
    },
    
    ...(active && {
      backgroundColor: colors.background.active,
      color: colors.text.primary,
      '&:hover': {
        backgroundColor: colors.background.hover,
      },
    }),
  };
});

const StyledSubItemButton = styled(ListItemButton)(({ theme, active }) => {
  const colors = getThemeColors(theme);
  return {
    margin: '2px 12px 2px 24px',
    borderRadius: '6px',
    minHeight: '40px',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    color: colors.text.primary,
    
    '&::before': {
      content: '""',
      position: 'absolute',
      left: '-12px',
      top: '50%',
      transform: 'translateY(-50%)',
      height: '2px',
      width: '8px',
      backgroundColor: active ? colors.primary : colors.text.tertiary,
      transition: 'all 0.2s ease-in-out',
    },
    
    '&:hover': {
      backgroundColor: colors.background.hover,
      transform: 'translateX(2px)',
      '&::before': {
        backgroundColor: colors.primary,
        width: '12px',
      },
    },
    
    ...(active && {
      backgroundColor: colors.background.active,
      color: colors.text.primary,
      '&:hover': {
        backgroundColor: colors.background.hover,
      },
    }),
  };
});

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme, open, isMobile }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    ...(open && {
      ...openedMixin(theme),
      '& .MuiDrawer-paper': openedMixin(theme),
    }),
    ...(!open && !isMobile && {
      ...closedMixin(theme),
      '& .MuiDrawer-paper': closedMixin(theme),
    }),
  }),
);

const UserProfile = styled(Box)(({ theme }) => {
  const colors = getThemeColors(theme);
  return {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.5),
    flex: 1,
    
    '& .MuiAvatar-root': {
      border: `2px solid ${colors.primary}`,
      transition: 'all 0.2s ease-in-out',
      boxShadow: `0 0 0 2px ${colors.primary}20`,
      
      '&:hover': {
        transform: 'scale(1.05)',
        boxShadow: `0 0 0 3px ${colors.primary}30`,
      },
    },
  };
});

const LogoutButton = styled(IconButton)(({ theme }) => {
  const colors = getThemeColors(theme);
  return {
    color: colors.text.secondary,
    transition: 'all 0.2s ease-in-out',
    
    '&:hover': {
      backgroundColor: colors.background.hover,
      color: colors.primary,
      transform: 'scale(1.1)',
    },
  };
});

const SectionTitle = styled(Typography)(({ theme }) => {
  const colors = getThemeColors(theme);
  return {
    color: colors.text.tertiary,
    fontWeight: 700,
    letterSpacing: '0.1em',
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    marginBottom: theme.spacing(1),
    marginTop: theme.spacing(2),
    paddingLeft: theme.spacing(2),
  };
});

const SidebarDrawer = ({ open, onDrawerClose, isMobile }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedItem, setExpandedItem] = React.useState('');
  
  // Use the menu items from your MenuItems.js file
  const menuItems = useMenuItems();
  
  // Get user details
  const userStr = localStorage.getItem('userDetails');
  const user = userStr ? JSON.parse(userStr) : null;
  const userRole = localStorage.getItem('role') || 'USER';

  // Auto-expand logic with improved path matching
  React.useEffect(() => {
    const currentMenuItem = menuItems.find(item => {
      if (item.navlabel) return false;
      return item.children?.some(subItem => location.pathname.startsWith(subItem.href)) ||
             location.pathname.startsWith(item.href);
    });
    
    if (currentMenuItem && currentMenuItem.children) {
      setExpandedItem(currentMenuItem.title);
    }
  }, [location.pathname, menuItems]);

  const handleNavigation = (path, text) => {
    navigate(path);
    if (isMobile) {
      onDrawerClose();
    }
  };

  const handleExpand = (text) => {
    setExpandedItem(expandedItem === text ? '' : text);
  };

  const handleLogout = () => {
    localStorage.removeItem('userDetails');
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    console.log('Logout clicked');
    navigate('/');
  };

  const isMainItemActive = (item) => {
    if (item.navlabel) return false;
    return item.children
      ? item.children.some(subItem => location.pathname.startsWith(subItem.href))
      : location.pathname.startsWith(item.href);
  };

  const isSubItemActive = (subItem) => {
    return location.pathname === subItem.href || location.pathname.startsWith(subItem.href + '/');
  };

  // Get user display name based on role
  const getUserDisplayName = () => {
    switch(userRole) {
      case 'SUPER_ADMIN': return 'Super Admin';
      case 'ADMIN': return 'Administrator';
      case 'MANAGER': return 'Manager';
      case 'SALESEXECUTIVE': return 'Sales Executive';
      case 'USER': return 'User';
      default: return 'User';
    }
  };

  const renderMenuItem = (item, index) => {
    // Skip navigation labels
    if (item.navlabel) {
      return open ? (
        <SectionTitle key={`navlabel-${index}`} variant="overline">
          {item.subheader}
        </SectionTitle>
      ) : null;
    }

    const ItemIcon = item.icon;
    const active = isMainItemActive(item);

    return (
      <React.Fragment key={item.title || index}>
        <ListItem disablePadding>
          <StyledListItemButton
            active={active}
            onClick={() => {
              if (item.children) {
                handleExpand(item.title);
              } else {
                handleNavigation(item.href, item.title);
              }
            }}
            sx={{
              justifyContent: open ? 'initial' : 'center',
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: open ? 3 : 'auto',
                justifyContent: 'center',
                color: theme.palette.sidebar.icon,
                transition: 'color 0.2s ease-in-out',
              }}
            >
              <ItemIcon />
            </ListItemIcon>
            <ListItemText 
              primary={item.title}
              sx={{
                opacity: open ? 1 : 0,
                '& .MuiTypography-root': {
                  color: theme.palette.sidebar.text,
                  fontWeight: active ? 600 : 500,
                  fontSize: '0.9rem',
                },
              }}
            />
            {item.children && open && (
              <Box
                component={expandedItem === item.title ? ExpandLess : ExpandMore}
                sx={{
                  color: theme.palette.sidebar.icon,
                  transition: 'all 0.2s ease-in-out',
                  transform: expandedItem === item.title ? 'rotate(180deg)' : 'rotate(0deg)',
                }}
              />
            )}
          </StyledListItemButton>
        </ListItem>
        
        {item.children && (
          <Collapse 
            in={expandedItem === item.title && open} 
            timeout={300} 
            unmountOnExit
          >
            <List component="div" disablePadding>
              {item.children.map((subItem) => {
                const SubItemIcon = subItem.icon;
                const subActive = isSubItemActive(subItem);
                
                return (
                  <StyledSubItemButton
                    key={subItem.title}
                    active={subActive}
                    onClick={() => handleNavigation(subItem.href)}
                  >
                    {SubItemIcon && (
                      <ListItemIcon
                        sx={{
                          minWidth: 0,
                          mr: 2,
                          justifyContent: 'center',
                          color: theme.palette.sidebar.icon,
                          '& svg': { fontSize: '1.1rem' },
                        }}
                      >
                        <SubItemIcon />
                      </ListItemIcon>
                    )}
                    <ListItemText 
                      primary={subItem.title}
                      sx={{
                        '& .MuiTypography-root': {
                          fontSize: '0.8rem',
                          fontWeight: subActive ? 600 : 400,
                          color: theme.palette.sidebar.text,
                        },
                      }}
                    />
                  </StyledSubItemButton>
                );
              })}
            </List>
          </Collapse>
        )}
      </React.Fragment>
    );
  };

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <DrawerHeader>
        {open && (
          <UserProfile>
            <Avatar 
              sx={{ width: 40, height: 40 }}
              src="/path-to-profile-image.jpg"
            >
              {user?.name?.charAt(0)?.toUpperCase() || userRole.charAt(0)}
            </Avatar>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography 
                variant="subtitle2" 
                sx={{ 
                  fontWeight: 600,
                  color: theme.palette.sidebar.text,
                  fontSize: '0.875rem',
                  lineHeight: 1.2,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {user?.name || 'User'}
              </Typography>
              <Typography 
                variant="caption" 
                sx={{ 
                  color: theme.palette.sidebar.text,
                  fontSize: '0.75rem',
                  lineHeight: 1,
                  display: 'block',
                }}
              >
                {user?.email || 'user@example.com'}
              </Typography>
              <Typography 
                variant="caption" 
                sx={{ 
                  color: theme.palette.primary.main,
                  fontSize: '0.7rem',
                  fontWeight: 500,
                }}
              >
                {getUserDisplayName()}
              </Typography>
            </Box>
          </UserProfile>
        )}
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          {open && (
            <LogoutButton size="small" onClick={handleLogout} title="Logout">
              <LogoutIcon fontSize="small" />
            </LogoutButton>
          )}
          <IconButton 
            onClick={onDrawerClose}
            size="small"
            sx={{
              color: theme.palette.sidebar.text,
              '&:hover': {
                backgroundColor: theme.palette.sidebar.hover,
                color: theme.palette.primary.main,
              },
            }}
          >
            <ChevronLeftIcon />
          </IconButton>
        </Box>
      </DrawerHeader>

      <Box sx={{ flex: 1, overflowY: 'auto', py: 1 }}>
        <List sx={{ px: 0 }}>
          {menuItems.map((item, index) => renderMenuItem(item, index))}
        </List>
      </Box>

      {/* Footer section */}
      {open && (
        <Box sx={{ 
          p: 2, 
          borderTop: `1px solid ${theme.palette.sidebar.border}`,
          backgroundColor: theme.palette.sidebar.background,
        }}>
          <Typography 
            variant="caption" 
            sx={{ 
              color: theme.palette.sidebar.text,
              display: 'block',
              textAlign: 'center',
            }}
          >
            © 2024 Your Application
          </Typography>
        </Box>
      )}
    </Box>
  );

  if (isMobile) {
    return (
      <MuiDrawer
        variant="temporary"
        open={open}
        onClose={onDrawerClose}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box',
            width: drawerWidth,
            backgroundColor: theme.palette.sidebar.background,
            borderRight: `1px solid ${theme.palette.sidebar.border}`,
          },
        }}
      >
        {drawerContent}
      </MuiDrawer>
    );
  }

  return (
    <Drawer variant="permanent" open={open} isMobile={isMobile}>
      {drawerContent}
    </Drawer>
  );
};

export default SidebarDrawer;
