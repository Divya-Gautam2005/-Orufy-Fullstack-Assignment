import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Auth from './pages/Auth.jsx';
import Dashboard from './pages/Dashboard.jsx';

export default function App() {
  // Retrieve saved session if available
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('orufy_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('orufy_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('orufy_user');
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Authentication Route */}
        <Route 
          path="/login" 
          element={
            user ? <Navigate to="/dashboard" replace /> : <Auth onLoginSuccess={handleLoginSuccess} />
          } 
        />

        {/* Protected Dashboard View */}
        <Route 
          path="/dashboard" 
          element={
            user ? <Dashboard onLogout={handleLogout} user={user} /> : <Navigate to="/login" replace />
          } 
        />

        {/* Alias mapping for Products view navigation tab */}
        <Route 
          path="/products" 
          element={
            user ? <Dashboard onLogout={handleLogout} user={user} /> : <Navigate to="/login" replace />
          } 
        />

        {/* Fallback root mapping */}
        <Route 
          path="*" 
          element={<Navigate to={user ? "/dashboard" : "/login"} replace />} 
        />
      </Routes>
    </BrowserRouter>
  );
}
