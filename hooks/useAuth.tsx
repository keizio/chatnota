'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api, ApiError } from '@/lib/api';
import { getToken, setToken, setRefreshToken, getRefreshToken, clearTokens, setTokenExpiry } from '@/lib/cookies';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
  register: (email: string, password: string, firstName: string, lastName?: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    const token = getToken();
    if (!token) {
      setIsLoading(false);
      return;
    }

    try {
      const profile = await api.auth.getProfile();
      setUser({
        id: profile.id,
        email: profile.email,
        firstName: profile.firstName,
        lastName: profile.lastName,
        avatar: profile.avatar,
      });
    } catch (error) {
      clearTokens();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const login = async (email: string, password: string, rememberMe: boolean = false) => {
    const { accessToken, refreshToken } = await api.auth.login({ email, password });
    
    setToken(accessToken, rememberMe);
    setRefreshToken(refreshToken, rememberMe);
    
    const payload = JSON.parse(atob(accessToken.split('.')[1]));
    setTokenExpiry(payload.exp);
    
    await fetchUser();
  };

  const register = async (email: string, password: string, firstName: string, lastName?: string) => {
    const { accessToken, refreshToken } = await api.auth.register({ email, password, firstName, lastName });
    
    setToken(accessToken, false);
    setRefreshToken(refreshToken, false);
    
    const payload = JSON.parse(atob(accessToken.split('.')[1]));
    setTokenExpiry(payload.exp);
    
    await fetchUser();
  };

  const logout = async () => {
    try {
      await api.auth.logout();
    } catch (error) {
      // Continue with logout even if API call fails
    }
    clearTokens();
    setUser(null);
  };

  const refreshSession = async () => {
    const refreshToken = getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token');
    }

    const { accessToken, refreshToken: newRefreshToken } = await api.auth.refresh(refreshToken);
    
    setToken(accessToken, false);
    setRefreshToken(newRefreshToken, false);
    
    const payload = JSON.parse(atob(accessToken.split('.')[1]));
    setTokenExpiry(payload.exp);
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        refreshSession,
        updateUser,
      }}
    >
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
