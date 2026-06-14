import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../utils/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('ac_user');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem('ac_token') || null);

  useEffect(() => {
    if (token) {
      localStorage.setItem('ac_token', token);
      // fetch fresh user data
      (async () => {
        try {
          const res = await api.get('/api/users/me');
          setUser(res.data);
          localStorage.setItem('ac_user', JSON.stringify(res.data));
        } catch (err) {
          console.warn('Failed refreshing user:', err);
          setUser(null);
          setToken(null);
          localStorage.removeItem('ac_token');
          localStorage.removeItem('ac_user');
        }
      })();
    } else {
      localStorage.removeItem('ac_token');
      localStorage.removeItem('ac_user');
      setUser(null);
    }
  }, [token]);

  const login = ({ token: t, user: u }) => {
    setToken(t);
    setUser(u);
    localStorage.setItem('ac_token', t);
    localStorage.setItem('ac_user', JSON.stringify(u));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('ac_token');
    localStorage.removeItem('ac_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

export default AuthContext;
