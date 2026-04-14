'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { setCookie, getCookie, deleteCookie } from 'cookies-next';

interface User {
  id: number;
  name: string;
  email: string;
  is_superuser: boolean;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (token: string, user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const initializeAuth = () => {
      const storedToken = getCookie('token');
      const storedUser = getCookie('user');
      
      if (storedToken && storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser as string);
          setToken(storedToken as string);
          setUser(parsedUser);
        } catch {
          deleteCookie('token');
          deleteCookie('user');
        }
      }
      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  const login = (newToken: string, newUser: User) => {
    // Set cookies with 7 days expiration, explicit path and relaxed SameSite for HTTP local network
    setCookie('token', newToken, { 
      maxAge: 60 * 60 * 24 * 7, 
      path: '/',
      sameSite: 'lax',
      secure: false 
    });
    setCookie('user', JSON.stringify(newUser), { 
      maxAge: 60 * 60 * 24 * 7, 
      path: '/',
      sameSite: 'lax',
      secure: false
    });
    
    setToken(newToken);
    setUser(newUser);
    
    // Hard refresh to ensure cookies are sent and middleware picks it up
    if (typeof window !== 'undefined') {
      window.location.href = '/dashboard';
    } else {
      router.push('/dashboard');
    }
  };

  const logout = () => {
    deleteCookie('token', { path: '/', sameSite: 'lax' });
    deleteCookie('user', { path: '/', sameSite: 'lax' });
    setToken(null);
    setUser(null);
    router.push('/login');
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
