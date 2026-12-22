import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('flexifit_user');
    return saved ? JSON.parse(saved) : {
      id: 1,
      name: 'Rahul Sharma',
      email: 'client@flexifit.com',
      role: 'Client',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      subscriptionStatus: 'ACTIVE',
      plan: 'Pro',
      tokens: 8
    };
  });

  const [token, setToken] = useState(() => localStorage.getItem('flexifit_jwt') || 'mock_jwt_token_client_123');

  useEffect(() => {
    if (user) {
      localStorage.setItem('flexifit_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('flexifit_user');
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('flexifit_jwt', token);
    } else {
      localStorage.removeItem('flexifit_jwt');
    }
  }, [token]);

  const login = (userData, jwtToken) => {
    setUser(userData);
    setToken(jwtToken || `token_${userData.role.toLowerCase()}_${Date.now()}`);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('flexifit_user');
    localStorage.removeItem('flexifit_jwt');
  };

  const switchRoleQuick = (roleName) => {
    if (roleName === 'Client') {
      setUser({
        id: 1,
        name: 'Rahul Sharma',
        email: 'client@flexifit.com',
        role: 'Client',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        subscriptionStatus: 'ACTIVE',
        plan: 'Pro',
        tokens: 8
      });
      setToken('mock_jwt_token_client_123');
    } else if (roleName === 'Trainer') {
      setUser({
        id: 2,
        name: 'Vikram Singh',
        email: 'trainer@flexifit.com',
        role: 'Trainer',
        avatar: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=150&q=80',
        specialty: 'Hypertrophy & Strength',
        kycStatus: 'APPROVED',
        rating: 4.9
      });
      setToken('mock_jwt_token_trainer_123');
    } else if (roleName === 'Admin') {
      setUser({
        id: 3,
        name: 'Aarav Patel (Admin)',
        email: 'admin@flexifit.com',
        role: 'Admin',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
      });
      setToken('mock_jwt_token_admin_123');
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, switchRoleQuick }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
