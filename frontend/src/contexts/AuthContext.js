import React, { createContext, useState, useEffect } from 'react';
import {
  login,
  register,
  googleLogin,
  whatsappLogin,
} from '../api/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  /* hydrate from localStorage */
  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  /* helpers */
  const handleAuth = (fn) => async (...args) => {
    const res = await fn(...args);
    setUser(res);
    localStorage.setItem('user', JSON.stringify(res));
    return res;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    loading,
    login: handleAuth(login),
    register: handleAuth(register),
    googleLogin: handleAuth(googleLogin),
    whatsappLogin: handleAuth(whatsappLogin),
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};