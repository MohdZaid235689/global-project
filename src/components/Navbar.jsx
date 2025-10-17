// // import React from 'react';
// // import { styled } from '@mui/material/styles';
// // import MuiAppBar from '@mui/material/AppBar';
// // import Toolbar from '@mui/material/Toolbar';
// // import IconButton from '@mui/material/IconButton';
// // import MenuIcon from '@mui/icons-material/Menu';
// // import Box from '@mui/material/Box';

// // const drawerWidth = 240;

// // const AppBar = styled(MuiAppBar, {
// //   shouldForwardProp: (prop) => prop !== 'open',
// // })(({ theme, open, isMobile }) => ({
// //   zIndex: theme.zIndex.drawer + 1,
// //   transition: theme.transitions.create(['width', 'margin'], {
// //     easing: theme.transitions.easing.sharp,
// //     duration: theme.transitions.duration.leavingScreen,
// //   }),
// //   backgroundColor: '#fff',
// //   boxShadow: 'none',
// //   borderBottom: '1px solid #eee',
// //   ...(open && !isMobile && {
// //     marginLeft: drawerWidth,
// //     width: `calc(100% - ${drawerWidth}px)`,
// //     transition: theme.transitions.create(['width', 'margin'], {
// //       easing: theme.transitions.easing.sharp,
// //       duration: theme.transitions.duration.enteringScreen,
// //     }),
// //   }),
// // }));

// // const Navbar = ({ open, onDrawerOpen, isMobile }) => {
// //   return (
// //     <AppBar position="fixed" open={open} isMobile={isMobile}>
// //       <Toolbar>
// //         <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
// //           <IconButton
// //             color="inherit"
// //             aria-label="open drawer"
// //             onClick={onDrawerOpen}
// //             edge="start"
// //             sx={{
// //               marginRight: 5,
// //               ...(!isMobile && open && { display: 'none' }),
// //               color: '#000',
// //             }}
// //           >
// //             <MenuIcon />
// //           </IconButton>
// //           <Box 
// //             component="img"
// //             src="/path-to-your-logo.png"
// //             alt="CRMS"
// //             sx={{ height: 40 }}
// //           />
// //         </Box>
// //       </Toolbar>
// //     </AppBar>
// //   );
// // };

// // export default Navbar;



// import React, { useState } from 'react';
// import { styled } from '@mui/material/styles';
// import MuiAppBar from '@mui/material/AppBar';
// import Toolbar from '@mui/material/Toolbar';
// import IconButton from '@mui/material/IconButton';
// import MenuIcon from '@mui/icons-material/Menu';
// import Box from '@mui/material/Box';
// import Menu from '@mui/material/Menu';
// import MenuItem from '@mui/material/MenuItem';
// import Avatar from '@mui/material/Avatar';
// import ListItemIcon from '@mui/material/ListItemIcon';
// import Divider from '@mui/material/Divider';
// import PersonIcon from '@mui/icons-material/Person';
// import DashboardIcon from '@mui/icons-material/Dashboard';
// import LogoutIcon from '@mui/icons-material/Logout';
// import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
// import Button from '@mui/material/Button';
// import { useNavigate } from 'react-router-dom';
// import logoimage from "../assets/loginpageimage/logo.png"

// const drawerWidth = 260;

// const AppBar = styled(MuiAppBar, {
//   shouldForwardProp: (prop) => prop !== 'open',
// })(({ theme, open, isMobile }) => ({
//   zIndex: theme.zIndex.drawer + 1,
//   transition: theme.transitions.create(['width', 'margin'], {
//     easing: theme.transitions.easing.sharp,
//     duration: theme.transitions.duration.leavingScreen,
//   }),
//   backgroundColor: '#fff',
//   boxShadow: 'none',
//   borderBottom: '1px solid #eee',
//   ...(open && !isMobile && {
//     marginLeft: drawerWidth,
//     width: `calc(100% - ${drawerWidth}px)`,
//     transition: theme.transitions.create(['width', 'margin'], {
//       easing: theme.transitions.easing.sharp,
//       duration: theme.transitions.duration.enteringScreen,
//     }),
//   }),
// }));

// const ProfileButton = styled(Button)(({ theme }) => ({
//   textTransform: 'none',
//   color: theme.palette.text.primary,
//   '&:hover': {
//     backgroundColor: 'rgba(0, 0, 0, 0.04)',
//   },
// }));

// const Navbar = ({ open, onDrawerOpen, isMobile }) => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const menuOpen = Boolean(anchorEl);
//   const navigate = useNavigate();

//   const handleClick = (event) => {
//     setAnchorEl(event.currentTarget);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//   };

//   const goMyProfile =()=>{
//     navigate('/dashboard/my-profile');
//   }

//   const goToDashboard =()=>{
//     navigate("/dashboard");
//   }

//   const handleLogout =()=>{
//     navigate("/");
//   }

//   return (
//     <AppBar position="fixed" open={open} isMobile={isMobile}>
//       <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
//         {/* Left side - Menu and Logo */}
//         <Box sx={{ display: 'flex', alignItems: 'center' }}>
//           <IconButton
//             color="inherit"
//             aria-label="open drawer"
//             onClick={onDrawerOpen}
//             edge="start"
//             sx={{
//               marginRight: 2,
//               ...(!isMobile && open && { display: 'none' }),
//               color: '#000',
//             }}
//           >
//             <MenuIcon />
//           </IconButton>
//           <Box
//             component="img"
//             src={logoimage}
//             alt="CRMS"
//             sx={{ height: 40 }}
//           />
//         </Box>

//         {/* Right side - Profile Menu */}
//         <Box>
//           <ProfileButton
//             onClick={handleClick}
//             endIcon={<KeyboardArrowDownIcon />}
//             startIcon={
//               <Avatar sx={{ width: 32, height: 32, bgcolor: '#f5f5f5' }}>
//                 <PersonIcon sx={{ color: '#757575', fontSize: 20 }} />
//               </Avatar>
//             }
//           >
//             My Profile
//           </ProfileButton>
//           <Menu
//             anchorEl={anchorEl}
//             open={menuOpen}
//             onClose={handleClose}
//             onClick={handleClose}
//             PaperProps={{
//               elevation: 2,
//               sx: {
//                 width: 200,
//                 maxWidth: '100%',
//                 mt: 1.5,
//               },
//             }}
//             transformOrigin={{ horizontal: 'right', vertical: 'top' }}
//             anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
//           >
//             <MenuItem onClick={goMyProfile}>
//               <ListItemIcon>
//                 <PersonIcon fontSize="small" />
//               </ListItemIcon>
//               My Profile
//             </MenuItem>
//             <MenuItem onClick={goToDashboard}>
//               <ListItemIcon>
//                 <DashboardIcon fontSize="small" />
//               </ListItemIcon>
//               Dashboard
//             </MenuItem>
//             <Divider />
//             <MenuItem sx={{ color: 'error.main' }} onClick={handleLogout}>
//               <ListItemIcon>
//                 <LogoutIcon fontSize="small" color="error" />
//               </ListItemIcon>
//               Logout
//             </MenuItem>
//           </Menu>
//         </Box>
//       </Toolbar>
//     </AppBar>
//   );
// };

// export default Navbar;






import React, { useState } from 'react';
import { styled, alpha } from '@mui/material/styles';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Box from '@mui/material/Box';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Avatar from '@mui/material/Avatar';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import PersonIcon from '@mui/icons-material/Person';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LogoutIcon from '@mui/icons-material/Logout';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import Badge from '@mui/material/Badge';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import {
  Language,
  Apps,
  ShoppingCart,
  Fullscreen,
  DarkMode,
} from '@mui/icons-material';

const drawerWidth = 260;

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open, isMobile }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  backgroundColor: theme.palette.navbar.background,
  boxShadow: 'none',
  borderBottom: `1px solid ${theme.palette.navbar.border}`,
  ...(open && !isMobile && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: '8px',
  backgroundColor: theme.palette.navbar.searchBackground,
  border: `1px solid ${theme.palette.navbar.searchBorder}`,
  '&:hover': {
    backgroundColor: theme.palette.navbar.searchBackground,
    borderColor: theme.palette.primary.main,
  },
  '&:focus-within': {
    backgroundColor: theme.palette.navbar.searchBackground,
    borderColor: theme.palette.primary.main,
    boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.2)}`,
  },
  marginLeft: 0,
  width: '100%',
  maxWidth: '400px',
  transition: 'all 0.2s ease-in-out',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
    minWidth: '300px',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.navbar.icon,
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: theme.palette.navbar.text,
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    paddingRight: theme.spacing(4),
    transition: theme.transitions.create('width'),
    fontSize: '0.875rem',
    '&::placeholder': {
      color: theme.palette.navbar.icon,
      opacity: 1,
    },
  },
}));

const ProfileButton = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  color: theme.palette.navbar.text,
  borderRadius: '8px',
  padding: theme.spacing(0.5, 1.5),
  transition: 'all 0.2s ease-in-out',
  '&:hover': {
    backgroundColor: theme.palette.navbar.hover,
    transform: 'translateY(-1px)',
  },
  '& .MuiButton-startIcon': {
    marginRight: theme.spacing(1),
  },
  '& .MuiButton-endIcon': {
    marginLeft: theme.spacing(1),
    transition: 'transform 0.2s ease-in-out',
  },
  '&:hover .MuiButton-endIcon': {
    transform: 'rotate(180deg)',
  },
}));

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.navbar.icon,
  transition: 'all 0.2s ease-in-out',
  '&:hover': {
    backgroundColor: theme.palette.navbar.hover,
    color: theme.palette.primary.main,
    transform: 'scale(1.05)',
  },
}));

const StyledMenu = styled(Menu)(({ theme }) => ({
  '& .MuiPaper-root': {
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.navbar.border}`,
    borderRadius: '8px',
    boxShadow: `0 4px 20px rgba(0, 0, 0, 0.15)`,
    minWidth: '220px',
    marginTop: theme.spacing(1),
  },
  '& .MuiMenuItem-root': {
    color: theme.palette.navbar.text,
    padding: theme.spacing(1.5, 2),
    transition: 'all 0.2s ease-in-out',
    '&:hover': {
      backgroundColor: theme.palette.navbar.hover,
      color: theme.palette.primary.main,
    },
    '& .MuiListItemIcon-root': {
      color: 'inherit',
      minWidth: '36px',
    },
  },
  '& .MuiDivider-root': {
    borderColor: theme.palette.navbar.border,
    margin: theme.spacing(0.5, 0),
  },
}));

const PageTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  fontSize: '1.1rem',
  color: theme.palette.navbar.text,
  marginLeft: theme.spacing(2),
  [theme.breakpoints.down('md')]: {
    display: 'none',
  },
}));

const NotificationButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.navbar.icon,
  transition: 'all 0.2s ease-in-out',
  position: 'relative',
  '&:hover': {
    backgroundColor: theme.palette.navbar.hover,
    color: theme.palette.primary.main,
    transform: 'scale(1.05)',
  },
}));

const Navbar = ({ open, onDrawerOpen, isMobile }) => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const [searchValue, setSearchValue] = useState('');
  const [notificationCount] = useState(3);
  const [shoppingCartCount] = useState(5);
  const menuOpen = Boolean(anchorEl);
  const navigate = useNavigate();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSearchChange = (event) => {
    setSearchValue(event.target.value);
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    if (searchValue.trim()) {
      console.log('Searching for:', searchValue);
    }
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('authToken');
      navigate("/");
    }
    handleClose();
  };

  const handleNotificationClick = () => {
    console.log('Notifications clicked');
  };

  const handleShoppingCartClick = () => {
    console.log('Shopping cart clicked');
  };

  const handleLanguageClick = () => {
    console.log('Language clicked');
  };

  const handleAppsClick = () => {
    console.log('Apps clicked');
  };

  const handleFullscreenClick = () => {
    console.log('Fullscreen clicked');
  };

  const handleDarkModeClick = () => {
    console.log('Dark mode clicked');
  };

  return (
    <AppBar position="fixed" open={open} isMobile={isMobile}>
      <Toolbar sx={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        minHeight: '64px !important',
        px: { xs: 2, sm: 3 },
      }}>
        {/* Left side - Menu and Search */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <StyledIconButton
            aria-label="open drawer"
            onClick={onDrawerOpen}
            edge="start"
            sx={{
              ...(!isMobile && open && { display: 'none' }),
            }}
          >
            <MenuIcon />
          </StyledIconButton>
          
          <Search>
            <SearchIconWrapper>
              <SearchIcon fontSize="small" />
            </SearchIconWrapper>
            <form onSubmit={handleSearchSubmit}>
              <StyledInputBase
                placeholder="Search..."
                value={searchValue}
                onChange={handleSearchChange}
                inputProps={{ 'aria-label': 'search' }}
              />
            </form>
          </Search>
        </Box>

        {/* Right side - Icons and Profile */}
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 1,
        }}>
          {/* Localization Icon */}
          <StyledIconButton
            onClick={handleLanguageClick}
            aria-label="language"
          >
            <Language />
          </StyledIconButton>

          {/* App Launcher Icon */}
          <StyledIconButton
            onClick={handleAppsClick}
            aria-label="apps"
          >
            <Apps />
          </StyledIconButton>

          {/* Shopping Cart Icon */}
          <StyledIconButton
            onClick={handleShoppingCartClick}
            aria-label="shopping cart"
          >
            <Badge 
              badgeContent={shoppingCartCount} 
              color="primary"
              sx={{
                '& .MuiBadge-badge': {
                  backgroundColor: theme.palette.navbar.notificationBadge,
                  color: theme.palette.navbar.notificationCount,
                  fontSize: '0.75rem',
                  minWidth: '18px',
                  height: '18px',
                },
              }}
            >
              <ShoppingCart />
            </Badge>
          </StyledIconButton>

          {/* Fullscreen Icon */}
          <StyledIconButton
            onClick={handleFullscreenClick}
            aria-label="fullscreen"
          >
            <Fullscreen />
          </StyledIconButton>

          {/* Dark Mode Icon */}
          <StyledIconButton
            onClick={handleDarkModeClick}
            aria-label="dark mode"
          >
            <DarkMode />
          </StyledIconButton>

          {/* Notification Icon */}
          <StyledIconButton
            onClick={handleNotificationClick}
            aria-label="notifications"
          >
            <Badge 
              badgeContent={notificationCount} 
              color="error"
              sx={{
                '& .MuiBadge-badge': {
                  backgroundColor: '#ff9800',
                  color: 'white',
                  fontSize: '0.75rem',
                  minWidth: '18px',
                  height: '18px',
                },
              }}
            >
              <NotificationsIcon />
            </Badge>
          </StyledIconButton>

          {/* User Profile */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 1 }}>
            <Avatar 
              sx={{ 
                width: 40, 
                height: 40,
                bgcolor: '#ffc107',
                color: '#000',
                fontWeight: 600,
              }}
            >
              AA
            </Avatar>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Typography 
                variant="subtitle2" 
                sx={{ 
                  color: theme.palette.navbar.text,
                  fontWeight: 500,
                  lineHeight: 1.2,
                }}
              >
                Anna Adame
              </Typography>
              <Typography 
                variant="caption" 
                sx={{ 
                  color: theme.palette.navbar.icon,
                  fontSize: '0.75rem',
                }}
              >
                Founder
              </Typography>
            </Box>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;