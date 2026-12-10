import { useCallback, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';
import type { LoginResponse, User } from '../mytypes/auth';
import { authHeaders, clearSession, getToken, getUser, saveSession } from '../Utils/authStorage';
import { BASE_URL } from '../constants/constants';



export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(getUser);
  const [token, setToken] = useState<string | null>(getToken);

  const login = useCallback(async (email: string, password: string) => {
    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);

    const { data } = await axios.post<LoginResponse>(`${BASE_URL}/login`, formData, {
      headers: { Accept: 'application/json' },
    });

    saveSession(data.token, data.user);
    setToken(data.token);
    setUser(data.user);
  }, []);

  const logout = useCallback(async () => {
    try {
      await axios.post(`${BASE_URL}/logout`, null, { headers: authHeaders() });
    } catch (error) {
      console.warn('Logout request failed, logging out locally', error);
    } finally {
      clearSession();
      setToken(null);
      setUser(null);
    }
  }, []);

  const value = useMemo(
    () => ({ user, isAuthenticated: !!token, login, logout }),
    [user, token, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}