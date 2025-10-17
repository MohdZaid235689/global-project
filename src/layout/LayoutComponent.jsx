// import React, { useState, useEffect } from "react";
// import { Outlet } from "react-router-dom";
// import {
//   Box,
//   CssBaseline,
//   Toolbar,
//   useMediaQuery,
//   useTheme,
// } from "@mui/material";
// import SidebarDrawer from "../components/SidebarDrawer";
// import Navbar from "../components/Navbar";

// const LayoutComponent = () => {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
//   const [open, setOpen] = useState(!isMobile);

//   useEffect(() => {
//     setOpen(!isMobile);
//   }, [isMobile]);

//   const handleDrawerOpen = () => {
//     setOpen(true);
//   };

//   const handleDrawerClose = () => {
//     setOpen(false);
//   };

//   return (
//     <Box sx={{ display: "flex" }}>
//       <CssBaseline />
//       <Navbar open={open} onDrawerOpen={handleDrawerOpen} isMobile={isMobile} />
//       <SidebarDrawer
//         open={open}
//         onDrawerClose={handleDrawerClose}
//         isMobile={isMobile}
//       />
//       <Box
//         component="main"
//         sx={{
//           backgroundColor: "#F9F9FC",
//           flexGrow: 1,
//           p: { xs: 2, sm: 3 },
//           width: "100%",
//           transition: theme.transitions.create("margin", {
//             easing: theme.transitions.easing.sharp,
//             duration: theme.transitions.duration.leavingScreen,
//           }),
//           ...(open && {
//             marginLeft: { xs: 0, sm: 0 },
//           }),
//         }}
//       >
//         <Toolbar />
//         <Outlet />
//       </Box>
//     </Box>
//   );
// };

// export default LayoutComponent;







import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import {
  Box,
  CssBaseline,
  Toolbar,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import SidebarDrawer from "../components/SidebarDrawer";
import Navbar from "../components/Navbar";

// Helper function to get layout colors from theme
const getLayoutColors = (theme) => ({
  background: theme.palette.layout.background,
  content: theme.palette.layout.content,
  paper: theme.palette.layout.paper,
  card: theme.palette.layout.card,
  hover: theme.palette.layout.hover,
  active: theme.palette.layout.active,
  border: theme.palette.layout.border,
  divider: theme.palette.layout.divider,
  shadow: theme.palette.layout.shadow,
  text: {
    primary: theme.palette.layout.text.primary,
    secondary: theme.palette.layout.text.secondary,
    tertiary: theme.palette.layout.text.tertiary,
  },
});

const LayoutComponent = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [open, setOpen] = useState(!isMobile);
  const colors = getLayoutColors(theme);

  useEffect(() => {
    setOpen(!isMobile);
  }, [isMobile]);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  return (
    <Box 
      sx={{ 
        display: "flex",
        backgroundColor: colors.background,
        minHeight: '100vh',
      }}
    >
      <CssBaseline />
      
      {/* Enhanced Global Styles for Light Grayish Theme */}
      <style>
        {`
          body {
            background-color: ${colors.background} !important;
            color: ${colors.text.primary} !important;
          }
          
          /* Scrollbar Styling for Light Theme */
          ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
          }
          
          ::-webkit-scrollbar-track {
            background: ${colors.background};
            border-radius: 4px;
          }
          
          ::-webkit-scrollbar-thumb {
            background: ${colors.border};
            border-radius: 4px;
            transition: background 0.2s ease;
          }
          
          ::-webkit-scrollbar-thumb:hover {
            background: ${colors.text.secondary};
          }
          
          /* Selection Color */
          ::selection {
            background-color: ${theme.palette.primary.main};
            color: white;
          }
          
          ::-moz-selection {
            background-color: ${theme.palette.primary.main};
            color: white;
          }
        `}
      </style>

      <Navbar 
        open={open} 
        onDrawerOpen={handleDrawerOpen} 
        isMobile={isMobile} 
      />
      
      <SidebarDrawer
        open={open}
        onDrawerClose={handleDrawerClose}
        isMobile={isMobile}
      />
      
      <Box
        component="main"
        sx={{
          backgroundColor: colors.content,
          flexGrow: 1,
          minHeight: '100vh',
          transition: theme.transitions.create(["margin", "background-color"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
          position: 'relative',
          
          // Content area styling
          '& > *': {
            position: 'relative',
            zIndex: 1,
          },
          
          // Padding adjustments
          p: { 
            xs: 2, 
            sm: 3 
          },
          
          // Responsive margin handling
          ...(open && !isMobile && {
            marginLeft: 0,
          }),
          
          // Enhanced content area
          '& .MuiPaper-root': {
            backgroundColor: colors.paper,
            color: colors.text.primary,
            borderColor: colors.border,
            boxShadow: `0 2px 8px ${colors.shadow}`,
          },
          
          // Form elements styling
          '& .MuiTextField-root': {
            '& .MuiOutlinedInput-root': {
              backgroundColor: colors.paper,
              color: colors.text.primary,
              '& fieldset': {
                borderColor: colors.border,
              },
              '&:hover fieldset': {
                borderColor: theme.palette.primary.main,
              },
              '&.Mui-focused fieldset': {
                borderColor: theme.palette.primary.main,
              },
            },
            '& .MuiInputLabel-root': {
              color: colors.text.secondary,
              '&.Mui-focused': {
                color: theme.palette.primary.main,
              },
            },
          },
          
          // Button styling removed - using custom Button component instead
          
          // Table styling
          '& .MuiTableContainer-root': {
            backgroundColor: colors.paper,
            '& .MuiTable-root': {
              '& .MuiTableHead-root': {
                backgroundColor: colors.background,
                '& .MuiTableCell-head': {
                  color: colors.text.primary,
                  fontWeight: 600,
                  borderBottom: `1px solid ${colors.border}`,
                },
              },
              '& .MuiTableBody-root': {
                '& .MuiTableRow-root': {
                  '&:nth-of-type(odd)': {
                    backgroundColor: colors.background,
                  },
                  '&:hover': {
                    backgroundColor: colors.hover,
                  },
                  '& .MuiTableCell-body': {
                    color: colors.text.primary,
                    borderBottom: `1px solid ${colors.divider}`,
                  },
                },
              },
            },
          },
          
          // Card styling
          '& .MuiCard-root': {
            backgroundColor: colors.card,
            borderColor: colors.border,
            boxShadow: `0 2px 8px ${colors.shadow}`,
          },
          
          // Typography styling
          '& .MuiTypography-root': {
            color: 'inherit',
            '&.MuiTypography-h1, &.MuiTypography-h2, &.MuiTypography-h3, &.MuiTypography-h4, &.MuiTypography-h5, &.MuiTypography-h6': {
              color: colors.text.primary,
            },
            '&.MuiTypography-body1, &.MuiTypography-body2': {
              color: colors.text.secondary,
            },
            '&.MuiTypography-caption': {
              color: colors.text.tertiary,
            },
          },
          
          // Divider styling
          '& .MuiDivider-root': {
            borderColor: colors.divider,
          },
          
          // Chip styling
          '& .MuiChip-root': {
            backgroundColor: colors.background,
            color: colors.text.primary,
            '&.MuiChip-filled': {
              '&.MuiChip-colorPrimary': {
                backgroundColor: theme.palette.primary.main,
                color: 'white',
              },
            },
          },
          
          // Dialog styling
          '& .MuiDialog-paper': {
            backgroundColor: colors.paper,
            color: colors.text.primary,
            boxShadow: `0 8px 32px ${colors.shadow}`,
          },
          
          // Menu styling
          '& .MuiMenu-paper': {
            backgroundColor: colors.paper,
            border: `1px solid ${colors.border}`,
            boxShadow: `0 4px 20px ${colors.shadow}`,
            '& .MuiMenuItem-root': {
              color: colors.text.primary,
              '&:hover': {
                backgroundColor: colors.hover,
              },
            },
          },
        }}
      >
        <Toolbar />
        
        {/* Content Container with Additional Styling */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            
            // Additional content area enhancements
            '& > *:first-of-type': {
              marginTop: 0,
            },
            
            // Ensure proper spacing for content
            '& .content-section': {
              backgroundColor: colors.paper,
              borderRadius: '12px',
              padding: theme.spacing(3),
              marginBottom: theme.spacing(3),
              border: `1px solid ${colors.border}`,
              boxShadow: `0 2px 8px ${colors.shadow}`,
            },
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default LayoutComponent;