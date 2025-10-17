import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Avatar,
  Chip,
  Paper,
  Stack,
  IconButton,
  Divider,
  LinearProgress,
  useTheme,
  useMediaQuery,
  Fade,
  Grow,
  Slide,
} from '@mui/material';

// Material-UI Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import AssignmentIcon from '@mui/icons-material/Assignment';
import SecurityIcon from '@mui/icons-material/Security';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import NotificationsIcon from '@mui/icons-material/Notifications';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import GroupIcon from '@mui/icons-material/Group';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import SpeedIcon from '@mui/icons-material/Speed';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import MessageIcon from '@mui/icons-material/Message';
import SettingsIcon from '@mui/icons-material/Settings';
import LaunchIcon from '@mui/icons-material/Launch';
import FavoriteIcon from '@mui/icons-material/Favorite';
import StarIcon from '@mui/icons-material/Star';

const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    {
      title: 'Total Users',
      value: '2,847',
      change: '+12.5%',
      trending: 'up',
      icon: GroupIcon,
      color: '#4CAF50',
      bgColor: 'rgba(76, 175, 80, 0.1)',
    },
    {
      title: 'Active Projects',
      value: '156',
      change: '+8.2%',
      trending: 'up',
      icon: AssignmentIcon,
      color: '#2196F3',
      bgColor: 'rgba(33, 150, 243, 0.1)',
    },
    {
      title: 'Revenue',
      value: '$89,247',
      change: '-2.1%',
      trending: 'down',
      icon: AttachMoneyIcon,
      color: '#FF9800',
      bgColor: 'rgba(255, 152, 0, 0.1)',
    },
    {
      title: 'Completed Tasks',
      value: '1,234',
      change: '+15.7%',
      trending: 'up',
      icon: TaskAltIcon,
      color: '#9C27B0',
      bgColor: 'rgba(156, 39, 176, 0.1)',
    },
  ];

  const quickActions = [
    {
      title: 'User Management',
      description: 'Manage user credentials and permissions',
      icon: SecurityIcon,
      color: '#FF6B6B',
      path: '/users',
    },
    {
      title: 'Analytics Dashboard',
      description: 'View detailed analytics and reports',
      icon: AnalyticsIcon,
      color: '#4ECDC4',
      path: '/analytics',
    },
    {
      title: 'Project Overview',
      description: 'Monitor active projects and tasks',
      icon: DashboardIcon,
      color: '#45B7D1',
      path: '/projects',
    },
    {
      title: 'Settings',
      description: 'Configure system preferences',
      icon: SettingsIcon,
      color: '#FFA07A',
      path: '/settings',
    },
  ];

  const recentActivities = [
    {
      user: 'John Doe',
      action: 'created new project',
      target: 'E-commerce Platform',
      time: '2 hours ago',
      avatar: 'JD',
    },
    {
      user: 'Sarah Wilson',
      action: 'completed task',
      target: 'User Authentication',
      time: '4 hours ago',
      avatar: 'SW',
    },
    {
      user: 'Mike Johnson',
      action: 'updated credentials for',
      target: 'Client Portal',
      time: '6 hours ago',
      avatar: 'MJ',
    },
    {
      user: 'Emma Davis',
      action: 'deployed update to',
      target: 'Payment Gateway',
      time: '1 day ago',
      avatar: 'ED',
    },
  ];

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: 3,
            textAlign: 'center',
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <SpeedIcon sx={{ fontSize: 48, color: '#FF6B6B', mb: 2 }} />
          <Typography variant="h6" sx={{ mb: 2 }}>
            Loading Dashboard...
          </Typography>
          <LinearProgress sx={{ width: 200, mx: 'auto' }} />
        </Paper>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        py: 3,
      }}
    >
      <Container maxWidth="xl">
        {/* Header Section */}
        <Fade in={true} timeout={800}>
          <Box sx={{ mb: 4 }}>
            <Stack
              direction={isMobile ? 'column' : 'row'}
              justifyContent="space-between"
              alignItems={isMobile ? 'flex-start' : 'center'}
              spacing={2}
            >
              <Box>
                <Typography
                  variant={isSmallMobile ? 'h4' : 'h3'}
                  sx={{
                    fontWeight: 700,
                    background: 'linear-gradient(45deg, #FF6B6B 30%, #FF8E53 90%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent',
                    mb: 1,
                  }}
                >
                  Welcome Back! 👋
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Here's what's happening with your projects today
                </Typography>
              </Box>
              
              <Stack direction="row" spacing={1}>
                <IconButton
                  sx={{
                    bgcolor: 'rgba(255, 107, 107, 0.1)',
                    '&:hover': { bgcolor: 'rgba(255, 107, 107, 0.2)' },
                  }}
                >
                  <NotificationsIcon sx={{ color: '#FF6B6B' }} />
                </IconButton>
                <IconButton
                  sx={{
                    bgcolor: 'rgba(255, 107, 107, 0.1)',
                    '&:hover': { bgcolor: 'rgba(255, 107, 107, 0.2)' },
                  }}
                >
                  <MessageIcon sx={{ color: '#FF6B6B' }} />
                </IconButton>
              </Stack>
            </Stack>
          </Box>
        </Fade>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} lg={3} key={index}>
              <Grow in={true} timeout={800 + index * 200}>
                <Card
                  elevation={2}
                  sx={{
                    p: 3,
                    height: '100%',
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #fff 0%, #fafafa 100%)',
                    border: '1px solid rgba(0,0,0,0.05)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    },
                  }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {stat.title}
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                        {stat.value}
                      </Typography>
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        {stat.trending === 'up' ? (
                          <TrendingUpIcon sx={{ fontSize: 16, color: '#4CAF50' }} />
                        ) : (
                          <TrendingDownIcon sx={{ fontSize: 16, color: '#f44336' }} />
                        )}
                        <Typography
                          variant="body2"
                          sx={{
                            color: stat.trending === 'up' ? '#4CAF50' : '#f44336',
                            fontWeight: 600,
                          }}
                        >
                          {stat.change}
                        </Typography>
                      </Stack>
                    </Box>
                    <Avatar
                      sx={{
                        bgcolor: stat.bgColor,
                        color: stat.color,
                        width: 56,
                        height: 56,
                      }}
                    >
                      <stat.icon sx={{ fontSize: 28 }} />
                    </Avatar>
                  </Stack>
                </Card>
              </Grow>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3}>
          {/* Quick Actions */}
          <Grid item xs={12} lg={8}>
            <Slide direction="right" in={true} timeout={1000}>
              <Card
                elevation={2}
                sx={{
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #fff 0%, #fafafa 100%)',
                  border: '1px solid rgba(0,0,0,0.05)',
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 600,
                      mb: 3,
                      color: 'text.primary',
                    }}
                  >
                    Quick Actions
                  </Typography>
                  
                  <Grid container spacing={2}>
                    {quickActions.map((action, index) => (
                      <Grid item xs={12} sm={6} key={index}>
                        <Card
                          elevation={0}
                          sx={{
                            p: 3,
                            borderRadius: 2,
                            border: '1px solid rgba(0,0,0,0.08)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              transform: 'translateY(-2px)',
                              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                              borderColor: action.color,
                            },
                          }}
                        >
                          <Stack direction="row" spacing={2} alignItems="flex-start">
                            <Avatar
                              sx={{
                                bgcolor: `${action.color}15`,
                                color: action.color,
                                width: 48,
                                height: 48,
                              }}
                            >
                              <action.icon sx={{ fontSize: 24 }} />
                            </Avatar>
                            <Box sx={{ flexGrow: 1 }}>
                              <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="flex-start"
                                sx={{ mb: 1 }}
                              >
                                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                  {action.title}
                                </Typography>
                                <LaunchIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                              </Stack>
                              <Typography variant="body2" color="text.secondary">
                                {action.description}
                              </Typography>
                            </Box>
                          </Stack>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Slide>
          </Grid>

          {/* Recent Activity */}
          <Grid item xs={12} lg={4}>
            <Slide direction="left" in={true} timeout={1000}>
              <Card
                elevation={2}
                sx={{
                  height: '100%',
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #fff 0%, #fafafa 100%)',
                  border: '1px solid rgba(0,0,0,0.05)',
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    sx={{ mb: 3 }}
                  >
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                      Recent Activity
                    </Typography>
                    <Chip
                      label="Live"
                      size="small"
                      sx={{
                        bgcolor: '#4CAF50',
                        color: 'white',
                        fontWeight: 600,
                      }}
                    />
                  </Stack>

                  <Stack spacing={3}>
                    {recentActivities.map((activity, index) => (
                      <Box key={index}>
                        <Stack direction="row" spacing={2} alignItems="flex-start">
                          <Avatar
                            sx={{
                              width: 40,
                              height: 40,
                              bgcolor: '#FF6B6B',
                              fontSize: 14,
                              fontWeight: 600,
                            }}
                          >
                            {activity.avatar}
                          </Avatar>
                          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                            <Typography variant="body2" sx={{ mb: 0.5 }}>
                              <strong>{activity.user}</strong> {activity.action}{' '}
                              <strong>{activity.target}</strong>
                            </Typography>
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={0.5}
                            >
                              <CalendarTodayIcon
                                sx={{ fontSize: 12, color: 'text.secondary' }}
                              />
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {activity.time}
                              </Typography>
                            </Stack>
                          </Box>
                        </Stack>
                        {index < recentActivities.length - 1 && (
                          <Divider sx={{ mt: 2 }} />
                        )}
                      </Box>
                    ))}
                  </Stack>

                  <Button
                    fullWidth
                    variant="outlined"
                    sx={{
                      mt: 3,
                      borderColor: '#FF6B6B',
                      color: '#FF6B6B',
                      '&:hover': {
                        borderColor: '#FF6B6B',
                        bgcolor: 'rgba(255, 107, 107, 0.05)',
                      },
                    }}
                  >
                    View All Activities
                  </Button>
                </CardContent>
              </Card>
            </Slide>
          </Grid>
        </Grid>

        {/* Footer Section */}
        <Fade in={true} timeout={1200}>
          <Box sx={{ mt: 4, textAlign: 'center' }}>
            <Paper
              elevation={1}
              sx={{
                p: 3,
                borderRadius: 3,
                background: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Stack
                direction="row"
                justifyContent="center"
                alignItems="center"
                spacing={1}
                sx={{ mb: 1 }}
              >
                <Typography variant="body2" color="text.secondary">
                  Made with
                </Typography>
                <FavoriteIcon sx={{ fontSize: 16, color: '#FF6B6B' }} />
                <Typography variant="body2" color="text.secondary">
                  using Material-UI
                </Typography>
              </Stack>
              <Stack direction="row" justifyContent="center" spacing={2}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon
                    key={star}
                    sx={{ fontSize: 16, color: '#FFD700' }}
                  />
                ))}
              </Stack>
            </Paper>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default Home;
