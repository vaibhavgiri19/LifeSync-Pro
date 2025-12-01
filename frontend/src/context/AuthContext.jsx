// frontend/src/context/AuthContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import { api } from '../services/api';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    // optionally fetch profile (if built)
    setUser({ token });
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    window.location.href = '/';
  };

  const loginWithToken = (token) => {
    localStorage.setItem('token', token);
    setUser({ token });
  };

  return (
    <AuthContext.Provider value={{ user, setUser, logout, loginWithToken, api }}>
      {children}
    </AuthContext.Provider>
  );
}
