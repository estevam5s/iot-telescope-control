import createContextHook from '@nkzw/create-context-hook';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { User } from '@/types';
import { apiClient } from '@/services/api';

const MOCK_USER: User = {
  id: 'mock-user-1',
  email: 'demo@uranum.app',
  name: 'Usuário Demo',
  createdAt: new Date().toISOString(),
};

export const [AuthProvider, useAuth] = createContextHook(() => {
  const [user, setUser] = useState<User | null>(MOCK_USER);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkAuth = useCallback(async () => {
    try {
      const token = await apiClient.getAccessToken();
      if (token) {
        const userData = await apiClient.getMe();
        setUser(userData);
      }
    } catch {
      console.log('Not authenticated');
      await apiClient.clearTokens();
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const login = useCallback(async (email: string, password: string) => {
    try {
      setError(null);
      const response = await apiClient.login(email, password);
      await apiClient.setTokens(response.tokens);
      setUser(response.user);
      return response.user;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao fazer login';
      setError(message);
      throw err;
    }
  }, []);

  const register = useCallback(async (email: string, password: string, name: string) => {
    try {
      setError(null);
      const response = await apiClient.register(email, password, name);
      await apiClient.setTokens(response.tokens);
      setUser(response.user);
      return response.user;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro ao criar conta';
      setError(message);
      throw err;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiClient.logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setUser(null);
      await apiClient.clearTokens();
    }
  }, []);

  return useMemo(() => ({
    user,
    loading,
    error,
    isAuthenticated: !!user,
    login,
    register,
    logout,
  }), [user, loading, error, login, register, logout]);
});
