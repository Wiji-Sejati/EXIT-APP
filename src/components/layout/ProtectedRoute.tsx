import React, { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { isUserAuthenticated, getUserProfile } from '@/services/userService';

export const ProtectedRoute: React.FC = () => {
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    // If not authenticated, initialize default mock profile for smooth development
    if (!isUserAuthenticated()) {
      getUserProfile();
      return true;
    }
    return true;
  });

  useEffect(() => {
    setIsAuthenticated(isUserAuthenticated());
  }, [location]);

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};
