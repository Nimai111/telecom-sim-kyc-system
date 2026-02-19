import { createContext, useContext, useState } from 'react';
import api from '../api/axiosConfig';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    
    // Debug — see exact response from backend
    console.log('✅ Full response:', response.data);

    // Backend returns { token: "..." } — handle both cases
    const token = response.data.token || response.data.accessToken || response.data;
    
    console.log('✅ Token:', token);

    // Decode JWT payload
    const parts = token.split('.');
    const payload = JSON.parse(atob(parts[1]));
    console.log('✅ JWT Payload:', payload);

    let role = payload.role || payload.roles || payload.authorities || 'USER';
    if (Array.isArray(role)) role = role[0];
    if (typeof role === 'string') role = role.replace('ROLE_', '');
    role = role.toUpperCase();

    console.log('✅ Role:', role);

    const userData = { username, role, token };

    localStorage.setItem('token', token);
    localStorage.setItem('role', role);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);

    return userData;
  };

  const register = async (username, password, role = 'USER') => {
    const response = await api.post('/auth/register', { username, password, role });
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);