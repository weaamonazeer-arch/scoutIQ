import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PlayerDashboard from './pages/PlayerDashboard';
import PlayerProfile from './pages/PlayerProfile';
import ClubDashboard from './pages/ClubDashboard';
import PlayerReport from './pages/PlayerReport';
import ClubShortlist from './pages/ClubShortlist';

function ProtectedRoute({ children, requiredRole }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-text-main">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      
      <Route 
        path="/player/dashboard" 
        element={
          <ProtectedRoute requiredRole="PLAYER">
            <PlayerDashboard />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/player/profile" 
        element={
          <ProtectedRoute requiredRole="PLAYER">
            <PlayerProfile />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/club/dashboard" 
        element={
          <ProtectedRoute requiredRole="CLUB">
            <ClubDashboard />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/club/player/:id" 
        element={
          <ProtectedRoute requiredRole="CLUB">
            <PlayerReport />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/club/shortlist" 
        element={
          <ProtectedRoute requiredRole="CLUB">
            <ClubShortlist />
          </ProtectedRoute>
        } 
      />
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-background">
          <AppRoutes />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
