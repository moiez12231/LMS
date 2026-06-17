// src/routes/PrivateRoute.jsx
import { Navigate } from 'react-router-dom';

const PrivateRoute = ({ children, allowedRoles = [] }) => {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  
  console.log('PrivateRoute check:', { token, userStr }); // Debug log
  
  // Not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  // Check role access
  if (allowedRoles.length > 0) {
    try {
      const user = JSON.parse(userStr);
      if (!allowedRoles.includes(user?.role)) {
        return <Navigate to="/student/dashboard" replace />;
      }
    } catch (error) {
      return <Navigate to="/login" replace />;
    }
  }
  
  return children;
};

export default PrivateRoute;