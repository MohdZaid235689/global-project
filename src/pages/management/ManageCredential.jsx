// // import React, { useState } from 'react';
// // import {
// //   Box,
// //   Container,
// //   Typography,
// //   TextField,
// //   Button,
// //   Grid,
// //   useTheme,
// //   useMediaQuery,
// // } from '@mui/material';
// // import PersonIcon from '@mui/icons-material/Person';
// // import EmailIcon from '@mui/icons-material/Email';
// // import PhoneIcon from '@mui/icons-material/Phone';
// // import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
// // import VisibilityIcon from '@mui/icons-material/Visibility';
// // import InputAdornment from '@mui/material/InputAdornment';
// // import IconButton from '@mui/material/IconButton';

// // const ManageCredential = () => {
// //   const theme = useTheme();
// //   const isMobile = useMediaQuery(theme.breakpoints.down('md'));
// //   const isSmallMobile = useMediaQuery(theme.breakpoints.down('sm'));

// //   const [showPassword, setShowPassword] = useState(false);
// //   const [formData, setFormData] = useState({
// //     name: '',
// //     email: '',
// //     mobileNumber: '',
// //     password: '',
// //     role: ''
// //   });

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData(prev => ({
// //       ...prev,
// //       [name]: value
// //     }));
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     console.log('Form submitted:', formData);
// //   };

// //   return (
// //     <Box
// //       sx={{
// //         minHeight: '100vh',
// //         display: 'flex',
// //         alignItems: 'center',
// //         justifyContent: 'center',
// //         backgroundColor: 'background.default',
// //       }}
// //     >
// //       <Container maxWidth="sm">
// //         <Box
// //           sx={{
// //             display: 'flex',
// //             flexDirection: 'column',
// //             alignItems: 'center',
// //             width: '100%',
// //             maxWidth: { xs: '100%', sm: '450px' },
// //             mx: 'auto',
// //             px: { xs: 2, sm: 0 },
// //           }}
// //         >
// //           <Typography
// //             variant={isSmallMobile ? 'h5' : 'h4'}
// //             sx={{
// //               mb: 0.5,
// //               fontWeight: 700,
// //               background: 'linear-gradient(45deg, #FF6B6B 30%, #FF8E53 90%)',
// //               backgroundClip: 'text',
// //               WebkitBackgroundClip: 'text',
// //               color: 'transparent',
// //               textAlign: 'center',
// //             }}
// //           >
// //             Manage Credentials
// //           </Typography>

// //           <Typography 
// //             variant="body2" 
// //             color="text.secondary" 
// //             sx={{ mb: 3, textAlign: 'center' }}
// //           >
// //             Update user credentials and information
// //           </Typography>

// //           <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
// //             <Grid container spacing={2}>
// //               <Grid item xs={12}>
// //                 <TextField
// //                   fullWidth
// //                   name="name"
// //                   label="Name"
// //                   value={formData.name}
// //                   onChange={handleChange}
// //                   size={isSmallMobile ? "small" : "medium"}
// //                   InputProps={{
// //                     endAdornment: (
// //                       <InputAdornment position="end">
// //                         <PersonIcon color="action" sx={{ fontSize: isSmallMobile ? 18 : 20 }} />
// //                       </InputAdornment>
// //                     ),
// //                   }}
// //                 />
// //               </Grid>

// //               <Grid item xs={12}>
// //                 <TextField
// //                   fullWidth
// //                   name="email"
// //                   label="Email Address"
// //                   type="email"
// //                   value={formData.email}
// //                   onChange={handleChange}
// //                   size={isSmallMobile ? "small" : "medium"}
// //                   InputProps={{
// //                     endAdornment: (
// //                       <InputAdornment position="end">
// //                         <EmailIcon color="action" sx={{ fontSize: isSmallMobile ? 18 : 20 }} />
// //                       </InputAdornment>
// //                     ),
// //                   }}
// //                 />
// //               </Grid>

// //               <Grid item xs={12}>
// //                 <TextField
// //                   fullWidth
// //                   name="mobileNumber"
// //                   label="Mobile Number"
// //                   value={formData.mobileNumber}
// //                   onChange={handleChange}
// //                   size={isSmallMobile ? "small" : "medium"}
// //                   InputProps={{
// //                     endAdornment: (
// //                       <InputAdornment position="end">
// //                         <PhoneIcon color="action" sx={{ fontSize: isSmallMobile ? 18 : 20 }} />
// //                       </InputAdornment>
// //                     ),
// //                   }}
// //                 />
// //               </Grid>

// //               <Grid item xs={12}>
// //                 <TextField
// //                   fullWidth
// //                   name="password"
// //                   label="Password"
// //                   type={showPassword ? 'text' : 'password'}
// //                   value={formData.password}
// //                   onChange={handleChange}
// //                   size={isSmallMobile ? "small" : "medium"}
// //                   InputProps={{
// //                     endAdornment: (
// //                       <InputAdornment position="end">
// //                         <IconButton
// //                           onClick={() => setShowPassword(!showPassword)}
// //                           edge="end"
// //                           size={isSmallMobile ? "small" : "medium"}
// //                         >
// //                           {showPassword ? 
// //                             <VisibilityIcon sx={{ fontSize: isSmallMobile ? 18 : 20 }} /> : 
// //                             <VisibilityOffIcon sx={{ fontSize: isSmallMobile ? 18 : 20 }} />
// //                           }
// //                         </IconButton>
// //                       </InputAdornment>
// //                     ),
// //                   }}
// //                 />
// //               </Grid>

// //               <Grid item xs={12}>
// //                 <TextField
// //                   fullWidth
// //                   name="role"
// //                   label="Role"
// //                   value={formData.role}
// //                   onChange={handleChange}
// //                   size={isSmallMobile ? "small" : "medium"}
// //                 />
// //               </Grid>
// //             </Grid>

// //             <Button
// //               type="submit"
// //               fullWidth
// //               variant="contained"
// //               sx={{
// //                 mt: 3,
// //                 mb: 2,
// //                 py: isSmallMobile ? 0.75 : 1,
// //                 background: 'linear-gradient(45deg, #FF6B6B 30%, #FF8E53 90%)',
// //                 boxShadow: '0 3px 5px 2px rgba(255, 105, 135, .3)',
// //                 '&:hover': {
// //                   background: 'linear-gradient(45deg, #FF8E53 30%, #FF6B6B 90%)',
// //                 },
// //               }}
// //             >
// //               Update Credentials
// //             </Button>
// //           </Box>
// //         </Box>
// //       </Container>
// //     </Box>
// //   );
// // };

// // export default ManageCredential;


// import React, { useState } from 'react';
// import {
//   Box,
//   Container,
//   Typography,
//   TextField,
//   Button,
//   Grid,
//   useTheme,
//   useMediaQuery,
//   Select,
//   MenuItem,
//   FormControl,
//   InputLabel,
// } from '@mui/material';
// import PersonIcon from '@mui/icons-material/Person';
// import EmailIcon from '@mui/icons-material/Email';
// import PhoneIcon from '@mui/icons-material/Phone';
// import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
// import VisibilityIcon from '@mui/icons-material/Visibility';
// import InputAdornment from '@mui/material/InputAdornment';
// import IconButton from '@mui/material/IconButton';

// const ManageCredential = () => {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('md'));
//   const isSmallMobile = useMediaQuery(theme.breakpoints.down('sm'));

//   const [showPassword, setShowPassword] = useState(false);
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     mobileNumber: '',
//     password: '',
//     role: ''
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Form submitted:', formData);
//   };

//   return (
//     <Box
//       sx={{
//         paddingY: "20px",
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         backgroundColor: 'background.default',
//         overflow: 'hidden',
//       }}
//     >
//       <Container maxWidth="lg">
//         <Box
//           sx={{
//             display: 'flex',
//             flexDirection: 'column',
//             alignItems: 'center',
//             width: '100%',
//             p: 4,
//             backgroundColor: 'background.paper',
//             borderRadius: 2,
//             boxShadow: '0 3px 10px rgb(0 0 0 / 0.2)',
//           }}
//         >
//           <Typography
//             variant={isSmallMobile ? 'h5' : 'h4'}
//             sx={{
//               mb: 0.5,
//               fontWeight: 700,
//               background: 'linear-gradient(45deg, #FF6B6B 30%, #FF8E53 90%)',
//               backgroundClip: 'text',
//               WebkitBackgroundClip: 'text',
//               color: 'transparent',
//               textAlign: 'center',
//             }}
//           >
//             Manage Credentials
//           </Typography>

//           <Typography 
//             variant="body2" 
//             color="text.secondary" 
//             sx={{ mb: 4, textAlign: 'center' }}
//           >
//             Update user credentials and information
//           </Typography>

//           <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>
//             <Grid container spacing={2}>
//               <Grid item xs={12} md={6}>
//                 <TextField
//                   fullWidth
//                   name="name"
//                   label="Name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   size={isSmallMobile ? "small" : "medium"}
//                   InputProps={{
//                     endAdornment: (
//                       <InputAdornment position="end">
//                         <PersonIcon color="action" sx={{ fontSize: isSmallMobile ? 18 : 20 }} />
//                       </InputAdornment>
//                     ),
//                   }}
//                 />
//               </Grid>

//               <Grid item xs={12} md={6}>
//                 <TextField
//                   fullWidth
//                   name="email"
//                   label="Email Address"
//                   type="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   size={isSmallMobile ? "small" : "medium"}
//                   InputProps={{
//                     endAdornment: (
//                       <InputAdornment position="end">
//                         <EmailIcon color="action" sx={{ fontSize: isSmallMobile ? 18 : 20 }} />
//                       </InputAdornment>
//                     ),
//                   }}
//                 />
//               </Grid>

//               <Grid item xs={12} md={6}>
//                 <TextField
//                   fullWidth
//                   name="mobileNumber"
//                   label="Mobile Number"
//                   value={formData.mobileNumber}
//                   onChange={handleChange}
//                   size={isSmallMobile ? "small" : "medium"}
//                   InputProps={{
//                     endAdornment: (
//                       <InputAdornment position="end">
//                         <PhoneIcon color="action" sx={{ fontSize: isSmallMobile ? 18 : 20 }} />
//                       </InputAdornment>
//                     ),
//                   }}
//                 />
//               </Grid>

//               <Grid item xs={12} md={6}>
//                 <TextField
//                   fullWidth
//                   name="password"
//                   label="Password"
//                   type={showPassword ? 'text' : 'password'}
//                   value={formData.password}
//                   onChange={handleChange}
//                   size={isSmallMobile ? "small" : "medium"}
//                   InputProps={{
//                     endAdornment: (
//                       <InputAdornment position="end">
//                         <IconButton
//                           onClick={() => setShowPassword(!showPassword)}
//                           edge="end"
//                           size={isSmallMobile ? "small" : "medium"}
//                         >
//                           {showPassword ? 
//                             <VisibilityIcon sx={{ fontSize: isSmallMobile ? 18 : 20 }} /> : 
//                             <VisibilityOffIcon sx={{ fontSize: isSmallMobile ? 18 : 20 }} />
//                           }
//                         </IconButton>
//                       </InputAdornment>
//                     ),
//                   }}
//                 />
//               </Grid>

//               <Grid item xs={12}>
//                 <FormControl fullWidth size={isSmallMobile ? "small" : "medium"}>
//                   <InputLabel>Role</InputLabel>
//                   <Select
//                     name="role"
//                     value={formData.role}
//                     label="Role"
//                     onChange={handleChange}
//                   >
//                     <MenuItem value="AGENT">Agent</MenuItem>
//                     <MenuItem value="CLIENT">Client</MenuItem>
//                   </Select>
//                 </FormControl>
//               </Grid>
//             </Grid>

//             <Button
//               type="submit"
//               fullWidth
//               variant="contained"
//               sx={{
//                 mt: 4,
//                 py: isSmallMobile ? 0.75 : 1,
//                 background: 'linear-gradient(45deg, #FF6B6B 30%, #FF8E53 90%)',
//                 boxShadow: '0 3px 5px 2px rgba(255, 105, 135, .3)',
//                 '&:hover': {
//                   background: 'linear-gradient(45deg, #FF8E53 30%, #FF6B6B 90%)',
//                 },
//               }}
//             >
//               Update Credentials
//             </Button>
//           </Box>
//         </Box>
//       </Container>
//     </Box>
//   );
// };

// export default ManageCredential;




import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  useTheme,
  useMediaQuery,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Card,
  CardContent,
  Divider,
  Chip,
  Avatar,
  Stack,
  Paper,
  useScrollTrigger,
  Fade,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SecurityIcon from '@mui/icons-material/Security';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import SaveIcon from '@mui/icons-material/Save';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';

const ManageCredential = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobileNumber: '',
    password: '',
    role: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const getRoleChipColor = (role) => {
    switch (role) {
      case 'AGENT':
        return { bgcolor: '#e3f2fd', color: '#1976d2' };
      case 'CLIENT':
        return { bgcolor: '#f3e5f5', color: '#7b1fa2' };
      default:
        return { bgcolor: '#f5f5f5', color: '#666' };
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4,
        px: 2,
      }}
    >
      <Container maxWidth="md">
        <Fade in={true} timeout={800}>
          <Paper
            elevation={24}
            sx={{
              borderRadius: 4,
              overflow: 'hidden',
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            {/* Header Section */}
            <Box
              sx={{
                background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
                p: 4,
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="4"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
                  opacity: 0.3,
                },
              }}
            >
              <Stack direction="row" alignItems="center" spacing={2} sx={{ position: 'relative', zIndex: 1 }}>
                <Avatar
                  sx={{
                    bgcolor: 'rgba(255, 255, 255, 0.2)',
                    width: 64,
                    height: 64,
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                  }}
                >
                  <SecurityIcon sx={{ fontSize: 32, color: 'white' }} />
                </Avatar>
                <Box>
                  <Typography
                    variant={isSmallMobile ? 'h5' : 'h4'}
                    sx={{
                      color: 'white',
                      fontWeight: 700,
                      mb: 0.5,
                      textShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    }}
                  >
                    Credential Manager
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'rgba(255, 255, 255, 0.9)',
                      fontWeight: 400,
                    }}
                  >
                    Secure user authentication & access control
                  </Typography>
                </Box>
              </Stack>
            </Box>

            <CardContent sx={{ p: 4 }}>
              {/* Role Preview Section */}
              {formData.role && (
                <Box sx={{ mb: 4 }}>
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <AdminPanelSettingsIcon color="action" />
                    <Typography variant="h6" color="text.secondary">
                      Selected Role
                    </Typography>
                    <Chip
                      label={formData.role}
                      sx={{
                        ...getRoleChipColor(formData.role),
                        fontWeight: 600,
                        px: 2,
                      }}
                    />
                  </Stack>
                  <Divider sx={{ mt: 2, mb: 3 }} />
                </Box>
              )}

              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  {/* Personal Information Section */}
                  <Grid item xs={12}>
                    <Typography
                      variant="h6"
                      sx={{
                        mb: 2,
                        color: 'text.primary',
                        fontWeight: 600,
                        borderLeft: '4px solid #FF6B6B',
                        pl: 2,
                      }}
                    >
                      Personal Information
                    </Typography>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="name"
                      label="Full Name"
                      value={formData.name}
                      onChange={handleChange}
                      variant="outlined"
                      size={isSmallMobile ? "small" : "medium"}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#FF6B6B',
                            },
                          },
                          '&.Mui-focused': {
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#FF6B6B',
                              borderWidth: 2,
                            },
                          },
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#FF6B6B',
                        },
                      }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PersonIcon sx={{ color: '#FF6B6B' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="email"
                      label="Email Address"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      variant="outlined"
                      size={isSmallMobile ? "small" : "medium"}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#FF6B6B',
                            },
                          },
                          '&.Mui-focused': {
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#FF6B6B',
                              borderWidth: 2,
                            },
                          },
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#FF6B6B',
                        },
                      }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <EmailIcon sx={{ color: '#FF6B6B' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="mobileNumber"
                      label="Mobile Number"
                      value={formData.mobileNumber}
                      onChange={handleChange}
                      variant="outlined"
                      size={isSmallMobile ? "small" : "medium"}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#FF6B6B',
                            },
                          },
                          '&.Mui-focused': {
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#FF6B6B',
                              borderWidth: 2,
                            },
                          },
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#FF6B6B',
                        },
                      }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PhoneIcon sx={{ color: '#FF6B6B' }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="password"
                      label="Password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={handleChange}
                      variant="outlined"
                      size={isSmallMobile ? "small" : "medium"}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#FF6B6B',
                            },
                          },
                          '&.Mui-focused': {
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#FF6B6B',
                              borderWidth: 2,
                            },
                          },
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#FF6B6B',
                        },
                      }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SecurityIcon sx={{ color: '#FF6B6B' }} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowPassword(!showPassword)}
                              edge="end"
                              size={isSmallMobile ? "small" : "medium"}
                              sx={{
                                color: '#FF6B6B',
                                '&:hover': {
                                  backgroundColor: 'rgba(255, 107, 107, 0.1)',
                                },
                              }}
                            >
                              {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>

                  {/* Access Control Section */}
                  <Grid item xs={12}>
                    <Typography
                      variant="h6"
                      sx={{
                        mb: 2,
                        mt: 2,
                        color: 'text.primary',
                        fontWeight: 600,
                        borderLeft: '4px solid #FF6B6B',
                        pl: 2,
                      }}
                    >
                      Access Control
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <FormControl 
                      fullWidth 
                      size={isSmallMobile ? "small" : "medium"}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#FF6B6B',
                            },
                          },
                          '&.Mui-focused': {
                            '& .MuiOutlinedInput-notchedOutline': {
                              borderColor: '#FF6B6B',
                              borderWidth: 2,
                            },
                          },
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: '#FF6B6B',
                        },
                      }}
                    >
                      <InputLabel>User Role</InputLabel>
                      <Select
                        name="role"
                        value={formData.role}
                        label="User Role"
                        onChange={handleChange}
                        startAdornment={
                          <InputAdornment position="start">
                            <AdminPanelSettingsIcon sx={{ color: '#FF6B6B', mr: 1 }} />
                          </InputAdornment>
                        }
                      >
                        <MenuItem value="AGENT">
                          <Stack direction="row" alignItems="center" spacing={1}>
                            <Chip
                              label="AGENT"
                              size="small"
                              sx={{ bgcolor: '#e3f2fd', color: '#1976d2' }}
                            />
                            <Typography variant="body2" color="text.secondary">
                              Full system access & management
                            </Typography>
                          </Stack>
                        </MenuItem>
                        <MenuItem value="CLIENT">
                          <Stack direction="row" alignItems="center" spacing={1}>
                            <Chip
                              label="CLIENT"
                              size="small"
                              sx={{ bgcolor: '#f3e5f5', color: '#7b1fa2' }}
                            />
                            <Typography variant="body2" color="text.secondary">
                              Limited access & self-service
                            </Typography>
                          </Stack>
                        </MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>

                {/* Action Button */}
                <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    startIcon={<SaveIcon />}
                    sx={{
                      px: 6,
                      py: 1.5,
                      borderRadius: 3,
                      background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
                      boxShadow: '0 8px 32px rgba(255, 107, 107, 0.3)',
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      textTransform: 'none',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #FF8E53 0%, #FF6B6B 100%)',
                        boxShadow: '0 12px 40px rgba(255, 107, 107, 0.4)',
                        transform: 'translateY(-2px)',
                      },
                      '&:active': {
                        transform: 'translateY(0)',
                      },
                    }}
                  >
                    Update Credentials
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Paper>
        </Fade>
      </Container>
    </Box>
  );
};

export default ManageCredential;
