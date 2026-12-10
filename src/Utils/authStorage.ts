import type { User } from "../mytypes/auth";
const TOKEN_KEY = 'token';
const USER_KEY = 'user';
export const getToken = (): string | null => localStorage.getItem(TOKEN_KEY);
export const getUser = (): User | null => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
};

export const saveSession = (token: string, user: User) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

export const authHeaders = () => ({
  Accept: 'application/json',
  Authorization: `Bearer ${getToken()}`,
});