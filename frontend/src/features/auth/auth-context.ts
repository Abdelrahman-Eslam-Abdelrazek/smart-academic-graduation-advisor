import { createContext } from 'react';
import type { CurrentUser, Role } from '@/types/common';
import type { LoginInput } from '@/lib/validation/auth.schemas';

export interface AuthState {
  user: CurrentUser | null;
  /** The role the user is acting as (a user can have more than one). */
  activeRole: Role | null;
  login: (input: LoginInput) => Promise<CurrentUser>;
  logout: () => void;
  setActiveRole: (role: Role) => void;
}

export const AuthContext = createContext<AuthState | null>(null);
