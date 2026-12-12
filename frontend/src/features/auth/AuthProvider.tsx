import { useCallback, useMemo, useState, type ReactNode } from 'react';
import type { CurrentUser, Role } from '@/types/common';
import type { LoginInput } from '@/lib/validation/auth.schemas';
import { authService } from '@/services/auth.service';
import { AuthContext } from './auth-context';

const USER_KEY = 'saa.user';

function readStoredUser(): CurrentUser | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as CurrentUser) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CurrentUser | null>(readStoredUser);
  const [activeRole, setActiveRole] = useState<Role | null>(() => readStoredUser()?.roles[0] ?? null);

  const login = useCallback(async (input: LoginInput) => {
    const res = await authService.login(input);
    localStorage.setItem(USER_KEY, JSON.stringify(res.user));
    setUser(res.user);
    setActiveRole(res.user.roles[0]);
    return res.user;
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    localStorage.removeItem(USER_KEY);
    setUser(null);
    setActiveRole(null);
  }, []);

  const value = useMemo(
    () => ({ user, activeRole, login, logout, setActiveRole }),
    [user, activeRole, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
