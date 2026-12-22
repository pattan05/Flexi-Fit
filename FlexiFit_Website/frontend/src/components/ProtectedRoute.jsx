import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = ({ allowedRoles, children }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div style={{
        padding: '50px',
        textAlign: 'center',
        backgroundColor: '#000000',
        color: '#FFFFFF',
        minHeight: '80vh',
        fontFamily: "'Outfit', sans-serif"
      }}>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#FFCE00', fontSize: '36px' }}>
          ACCESS DENIED
        </h1>
        <p style={{ fontSize: '18px', color: '#888888', marginTop: '10px' }}>
          Your role (<strong style={{ color: '#FFFFFF' }}>{user.role}</strong>) does not have authorization to view this section.
        </p>
      </div>
    );
  }

  return children;
};
