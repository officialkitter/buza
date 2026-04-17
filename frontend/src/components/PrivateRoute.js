import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children, roles }) => {
  const { isAuthenticated, loading, user } = useAuth();

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <p>Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (roles && roles.length > 0) {
    const userRole = user?.role || user?.roles || null;
    // support both single role string or array on user
    const allowed = Array.isArray(userRole)
      ? userRole.some(r => roles.includes(r))
      : roles.includes(userRole);

    if (!allowed) {
      return <Navigate to="/" replace />;
    }
  }

  return children;
};

export default PrivateRoute;
