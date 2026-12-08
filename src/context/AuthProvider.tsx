import { useCallback, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { AuthContext } from './AuthContext';
import { loginRequest, logoutRequest } from '../api/auth';
import type { User } from '../mytypes/auth';
import { clearSession, getToken, getUser, saveSession} from '../Utils/authStorage';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(getUser);
  const [token, setToken] = useState<string | null>(getToken);

  const login = useCallback(async (email: string, password: string) => {
    const data = await loginRequest(email, password);
    saveSession(data.token, data.user);
    setToken(data.token);
    setUser(data.user);
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } catch(error) {
        //now only clear the session and set user and token to null, even if the logout request fails
     console.log(error)
    } 
    finally {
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