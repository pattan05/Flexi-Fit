import React from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { ProtectedRoute } from './components/ProtectedRoute';

import LoginRegister from './pages/LoginRegister';

// Client Portal Pages
import TodaysProtocol from './pages/client/TodaysProtocol';
import GoalRoadmapPassport from './pages/client/GoalRoadmapPassport';
import FlexMatchMap from './pages/client/FlexMatchMap';
import TokenBookerWallet from './pages/client/TokenBookerWallet';
import VideoLibraryDeck from './pages/client/VideoLibraryDeck';
import TrainerComms from './pages/client/TrainerComms';

// Trainer Portal Pages
import ClientRosterTelemetry from './pages/trainer/ClientRosterTelemetry';
import PrescriptionBuilder from './pages/trainer/PrescriptionBuilder';
import ScheduleCapacityGate from './pages/trainer/ScheduleCapacityGate';
import FormReviewInbox from './pages/trainer/FormReviewInbox';
import RevenueTerminal from './pages/trainer/RevenueTerminal';

// Admin Portal Pages
import SubscriptionController from './pages/admin/SubscriptionController';
import KycPipeline from './pages/admin/KycPipeline';
import ContentModeration from './pages/admin/ContentModeration';
import MasterDirectory from './pages/admin/MasterDirectory';
import EscrowPayouts from './pages/admin/EscrowPayouts';

function NavigationHeader() {
  const { user, logout, switchRoleQuick } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname === '/login') return null;

  return (
    <header style={{
      backgroundColor: '#111111',
      borderBottom: '1px solid #222222',
      padding: '0 30px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: '70px',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      {/* Brand Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <Link to="/login" style={{ textDecoration: 'none' }}>
          <div style={{
            fontFamily: "'Bebas Neue', 'Anton', sans-serif",
            fontSize: '28px',
            color: '#FFFFFF',
            letterSpacing: '1px'
          }}>
            FLEXI<span style={{ color: '#FFCE00' }}>FIT</span>
          </div>
        </Link>

        {/* Dynamic Navigation Sub-Tabs depending on Active User Role */}
        {user?.role === 'Client' && (
          <nav style={{ display: 'flex', gap: '15px', marginLeft: '20px' }}>
            <Link to="/client/protocol" style={{ color: location.pathname === '/client/protocol' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Today's Protocol</Link>
            <Link to="/client/roadmap" style={{ color: location.pathname === '/client/roadmap' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Goal Passport</Link>
            <Link to="/client/discovery" style={{ color: location.pathname === '/client/discovery' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Trainer Map</Link>
            <Link to="/client/booker" style={{ color: location.pathname === '/client/booker' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Token Booker</Link>
            <Link to="/client/videos" style={{ color: location.pathname === '/client/videos' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Video Library</Link>
            <Link to="/client/comms" style={{ color: location.pathname === '/client/comms' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Trainer Chat</Link>
          </nav>
        )}

        {user?.role === 'Trainer' && (
          <nav style={{ display: 'flex', gap: '15px', marginLeft: '20px' }}>
            <Link to="/trainer/telemetry" style={{ color: location.pathname === '/trainer/telemetry' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Client Roster</Link>
            <Link to="/trainer/prescription" style={{ color: location.pathname === '/trainer/prescription' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Prescription Builder</Link>
            <Link to="/trainer/schedule" style={{ color: location.pathname === '/trainer/schedule' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Schedule Gate</Link>
            <Link to="/trainer/reviews" style={{ color: location.pathname === '/trainer/reviews' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Form Reviews</Link>
            <Link to="/trainer/revenue" style={{ color: location.pathname === '/trainer/revenue' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Payout Terminal</Link>
          </nav>
        )}

        {user?.role === 'Admin' && (
          <nav style={{ display: 'flex', gap: '15px', marginLeft: '20px' }}>
            <Link to="/admin/subscription-controller" style={{ color: location.pathname === '/admin/subscription-controller' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Tier Controller</Link>
            <Link to="/admin/kyc" style={{ color: location.pathname === '/admin/kyc' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>KYC Pipeline</Link>
            <Link to="/admin/moderation" style={{ color: location.pathname === '/admin/moderation' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Content Moderation</Link>
            <Link to="/admin/directory" style={{ color: location.pathname === '/admin/directory' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Master Directory</Link>
            <Link to="/admin/escrow" style={{ color: location.pathname === '/admin/escrow' ? '#FFCE00' : '#CCCCCC', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Escrow Payouts</Link>
          </nav>
        )}
      </div>

      {/* User Profile & Quick Role Switch Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div style={{ display: 'flex', gap: '6px', backgroundColor: '#000000', padding: '4px', borderRadius: '6px', border: '1px solid #333333' }}>
          <button
            onClick={() => { switchRoleQuick('Client'); navigate('/client/protocol'); }}
            style={{ backgroundColor: user?.role === 'Client' ? '#FFCE00' : 'transparent', color: user?.role === 'Client' ? '#000000' : '#888888', border: 'none', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            Client
          </button>
          <button
            onClick={() => { switchRoleQuick('Trainer'); navigate('/trainer/telemetry'); }}
            style={{ backgroundColor: user?.role === 'Trainer' ? '#FFCE00' : 'transparent', color: user?.role === 'Trainer' ? '#000000' : '#888888', border: 'none', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            Trainer
          </button>
          <button
            onClick={() => { switchRoleQuick('Admin'); navigate('/admin/subscription-controller'); }}
            style={{ backgroundColor: user?.role === 'Admin' ? '#FFCE00' : 'transparent', color: user?.role === 'Admin' ? '#000000' : '#888888', border: 'none', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            Admin
          </button>
        </div>

        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={user.avatar} alt={user.name} style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid #FFCE00', objectFit: 'cover' }} />
            <button
              onClick={() => { logout(); navigate('/login'); }}
              style={{ backgroundColor: 'transparent', color: '#FF8888', border: '1px solid #552222', padding: '6px 12px', borderRadius: '4px', fontSize: '12px', cursor: 'pointer' }}
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

function MainApp() {
  return (
    <div style={{ backgroundColor: '#000000', minHeight: '100vh', color: '#FFFFFF' }}>
      <NavigationHeader />
      <Routes>
        <Route path="/login" element={<LoginRegister />} />

        {/* Client Portal Protected Routes */}
        <Route path="/client/protocol" element={<ProtectedRoute allowedRoles={['Client']}><TodaysProtocol /></ProtectedRoute>} />
        <Route path="/client/roadmap" element={<ProtectedRoute allowedRoles={['Client']}><GoalRoadmapPassport /></ProtectedRoute>} />
        <Route path="/client/discovery" element={<ProtectedRoute allowedRoles={['Client']}><FlexMatchMap /></ProtectedRoute>} />
        <Route path="/client/booker" element={<ProtectedRoute allowedRoles={['Client']}><TokenBookerWallet /></ProtectedRoute>} />
        <Route path="/client/videos" element={<ProtectedRoute allowedRoles={['Client']}><VideoLibraryDeck /></ProtectedRoute>} />
        <Route path="/client/comms" element={<ProtectedRoute allowedRoles={['Client']}><TrainerComms /></ProtectedRoute>} />

        {/* Trainer Portal Protected Routes */}
        <Route path="/trainer/telemetry" element={<ProtectedRoute allowedRoles={['Trainer']}><ClientRosterTelemetry /></ProtectedRoute>} />
        <Route path="/trainer/prescription" element={<ProtectedRoute allowedRoles={['Trainer']}><PrescriptionBuilder /></ProtectedRoute>} />
        <Route path="/trainer/schedule" element={<ProtectedRoute allowedRoles={['Trainer']}><ScheduleCapacityGate /></ProtectedRoute>} />
        <Route path="/trainer/reviews" element={<ProtectedRoute allowedRoles={['Trainer']}><FormReviewInbox /></ProtectedRoute>} />
        <Route path="/trainer/revenue" element={<ProtectedRoute allowedRoles={['Trainer']}><RevenueTerminal /></ProtectedRoute>} />

        {/* Admin Portal Protected Routes */}
        <Route path="/admin/subscription-controller" element={<ProtectedRoute allowedRoles={['Admin']}><SubscriptionController /></ProtectedRoute>} />
        <Route path="/admin/kyc" element={<ProtectedRoute allowedRoles={['Admin']}><KycPipeline /></ProtectedRoute>} />
        <Route path="/admin/moderation" element={<ProtectedRoute allowedRoles={['Admin']}><ContentModeration /></ProtectedRoute>} />
        <Route path="/admin/directory" element={<ProtectedRoute allowedRoles={['Admin']}><MasterDirectory /></ProtectedRoute>} />
        <Route path="/admin/escrow" element={<ProtectedRoute allowedRoles={['Admin']}><EscrowPayouts /></ProtectedRoute>} />

        {/* Fallback route */}
        <Route path="*" element={<LoginRegister />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <BrowserRouter>
          <MainApp />
        </BrowserRouter>
      </AppProvider>
    </AuthProvider>
  );
}
