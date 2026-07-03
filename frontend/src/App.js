import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './styles/global.css';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import FlightMonitoring from './pages/FlightMonitoring';
import PassengerMonitoring from './pages/PassengerMonitoring';
import BaggageTracking from './pages/BaggageTracking';
import SecurityMonitoring from './pages/SecurityMonitoring';
import AlertsPage from './pages/AlertsPage';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';

function AppLayout({ children, user, setUser }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div style={{ display: 'flex' }}>
      <Sidebar user={user} setUser={setUser} isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="main-content" style={{ flex: 1 }}>
        <TopBar user={user} setSidebarOpen={setSidebarOpen} />
        {children}
      </div>
    </div>
  );
}

function ProtectedRoute({ user, children }) {
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('aero_user');
    return stored ? JSON.parse(stored) : null;
  });

  const handleSetUser = (u) => {
    setUser(u);
    if (u) localStorage.setItem('aero_user', JSON.stringify(u));
    else localStorage.removeItem('aero_user');
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage setUser={handleSetUser} />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={
          <ProtectedRoute user={user}>
            <AppLayout user={user} setUser={handleSetUser}>
              <Dashboard />
            </AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/flights" element={
          <ProtectedRoute user={user}>
            <AppLayout user={user} setUser={handleSetUser}>
              <FlightMonitoring />
            </AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/passengers" element={
          <ProtectedRoute user={user}>
            <AppLayout user={user} setUser={handleSetUser}>
              <PassengerMonitoring />
            </AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/baggage" element={
          <ProtectedRoute user={user}>
            <AppLayout user={user} setUser={handleSetUser}>
              <BaggageTracking />
            </AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/security" element={
          <ProtectedRoute user={user}>
            <AppLayout user={user} setUser={handleSetUser}>
              <SecurityMonitoring />
            </AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/alerts" element={
          <ProtectedRoute user={user}>
            <AppLayout user={user} setUser={handleSetUser}>
              <AlertsPage />
            </AppLayout>
          </ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
