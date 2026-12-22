import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function LoginRegister() {
  const { login, switchRoleQuick } = useAuth();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Client');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password || (isRegister && !name)) {
      setError('Please fill in all required fields.');
      return;
    }

    const userData = {
      id: Date.now(),
      name: isRegister ? name : (email.includes('trainer') ? 'Vikram Singh' : email.includes('admin') ? 'Aarav Patel' : 'Rahul Sharma'),
      email,
      role: isRegister ? role : (email.includes('trainer') ? 'Trainer' : email.includes('admin') ? 'Admin' : 'Client'),
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      subscriptionStatus: 'ACTIVE',
      plan: 'Pro',
      tokens: 8
    };

    login(userData, `jwt_${userData.role.toLowerCase()}_token`);

    if (userData.role === 'Client') navigate('/client/protocol');
    else if (userData.role === 'Trainer') navigate('/trainer/telemetry');
    else navigate('/admin/subscription-controller');
  };

  const handleQuickLogin = (selectedRole) => {
    switchRoleQuick(selectedRole);
    if (selectedRole === 'Client') navigate('/client/protocol');
    else if (selectedRole === 'Trainer') navigate('/trainer/telemetry');
    else navigate('/admin/subscription-controller');
  };

  return (
    <div style={{
      backgroundColor: '#000000',
      minHeight: '90vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      fontFamily: "'Outfit', sans-serif"
    }}>
      <div style={{
        backgroundColor: '#111111',
        border: '1px solid #222222',
        borderRadius: '12px',
        maxWidth: '480px',
        width: '100%',
        padding: '40px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.8)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '25px' }}>
          <h1 style={{
            fontFamily: "'Bebas Neue', 'Anton', sans-serif",
            fontSize: '40px',
            color: '#FFFFFF',
            letterSpacing: '2px',
            margin: 0
          }}>
            FLEXI<span style={{ color: '#FFCE00' }}>FIT</span> AUTH
          </h1>
          <p style={{ color: '#888888', fontSize: '14px', marginTop: '6px' }}>
            {isRegister ? 'Create your platform account' : 'Sign in to access your portal'}
          </p>
        </div>

        {/* Quick RBAC Switcher Bar */}
        <div style={{
          backgroundColor: '#1a1a1a',
          border: '1px solid #333333',
          borderRadius: '8px',
          padding: '12px',
          marginBottom: '25px'
        }}>
          <p style={{ color: '#FFCE00', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 10px 0', textAlign: 'center' }}>
            ⚡ 1-Click Role Direct Access
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
            <button
              onClick={() => handleQuickLogin('Client')}
              style={{
                backgroundColor: '#222222',
                color: '#FFFFFF',
                border: '1px solid #FFCE00',
                padding: '8px 4px',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              🏋️ Client
            </button>
            <button
              onClick={() => handleQuickLogin('Trainer')}
              style={{
                backgroundColor: '#222222',
                color: '#FFFFFF',
                border: '1px solid #FFCE00',
                padding: '8px 4px',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              💪 Trainer
            </button>
            <button
              onClick={() => handleQuickLogin('Admin')}
              style={{
                backgroundColor: '#222222',
                color: '#FFFFFF',
                border: '1px solid #FFCE00',
                padding: '8px 4px',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              👑 Admin
            </button>
          </div>
        </div>

        {error && (
          <div style={{
            backgroundColor: '#330000',
            border: '1px solid #FF3333',
            color: '#FF8888',
            padding: '10px',
            borderRadius: '6px',
            fontSize: '13px',
            marginBottom: '20px'
          }}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {isRegister && (
            <div>
              <label style={{ color: '#CCCCCC', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                style={{
                  width: '100%',
                  backgroundColor: '#000000',
                  border: '1px solid #333333',
                  color: '#FFFFFF',
                  padding: '12px',
                  borderRadius: '6px',
                  boxSizing: 'border-box'
                }}
              />
            </div>
          )}

          <div>
            <label style={{ color: '#CCCCCC', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. client@flexifit.com"
              style={{
                width: '100%',
                backgroundColor: '#000000',
                border: '1px solid #333333',
                color: '#FFFFFF',
                padding: '12px',
                borderRadius: '6px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div>
            <label style={{ color: '#CCCCCC', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                width: '100%',
                backgroundColor: '#000000',
                border: '1px solid #333333',
                color: '#FFFFFF',
                padding: '12px',
                borderRadius: '6px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {isRegister && (
            <div>
              <label style={{ color: '#CCCCCC', fontSize: '13px', display: 'block', marginBottom: '6px' }}>Platform Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                style={{
                  width: '100%',
                  backgroundColor: '#000000',
                  border: '1px solid #333333',
                  color: '#FFCE00',
                  padding: '12px',
                  borderRadius: '6px',
                  fontWeight: 'bold',
                  boxSizing: 'border-box'
                }}
              >
                <option value="Client">Client / Gym Member</option>
                <option value="Trainer">Certified Personal Trainer</option>
                <option value="Admin">System Administrator</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            style={{
              backgroundColor: '#FFCE00',
              color: '#000000',
              border: 'none',
              padding: '14px',
              borderRadius: '6px',
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '18px',
              letterSpacing: '1px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginTop: '10px'
            }}
          >
            {isRegister ? 'CREATE FLEXIFIT ACCOUNT' : 'SECURE SIGN IN'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button
            onClick={() => { setIsRegister(!isRegister); setError(''); }}
            style={{
              background: 'none',
              border: 'none',
              color: '#888888',
              fontSize: '13px',
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
          >
            {isRegister ? 'Already have an account? Sign in here' : "Don't have an account? Register now"}
          </button>
        </div>
      </div>
    </div>
  );
}
