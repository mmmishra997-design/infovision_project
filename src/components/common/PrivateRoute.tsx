import React from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '../../redux/store';
import { Navigate } from 'react-router-dom';

interface PrivateRouteProps {
  role: 'admin' | 'enduser';
  children: React.ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ role, children }) => {
  const userRole = useSelector((state: AppState) => state.auth.user?.role);

  if (!userRole) return <Navigate to="/login" />;
  if (userRole !== role) return <div>Access Denied</div>;

  return <>{children}</>; 
};

export default PrivateRoute;
