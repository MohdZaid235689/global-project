import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { hasRouteAccess, getDefaultRoute } from './RoleConfig';

export const RoleBasedGuard = ({ children, allowedRoles = [] }) => {
  const location = useLocation();
  const userRole = localStorage.getItem('role'); // Fixed: get role directly
  
  if (!userRole) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  // Check if user role is in allowed roles
  const hasAccess = allowedRoles.length === 0 || allowedRoles.includes(userRole);
  
  if (!hasAccess) {
    return <Navigate to="/auth/403" replace />;
  }

  return <>{children}</>;
};

export const AuthGuard = ({ children }) => {
  const location = useLocation();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role'); // Fixed variable name

  if (!role || !token) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export const GuestGuard = ({ children }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role'); // Fixed variable name
  
  if (role && token) {
    const defaultRoute = getDefaultRoute(role);
    return <Navigate to={defaultRoute} replace />;
  }
  
  return <>{children}</>;
};
