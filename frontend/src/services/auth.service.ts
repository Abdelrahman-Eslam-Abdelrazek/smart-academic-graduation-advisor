// Example of the service pattern every feature follows:
//   - one exported object per backend module
//   - each function returns typed data
//   - when env.useMocks is true it returns mock data, so the UI works without the backend.

import { env } from '@/config/env';
import type { AuthTokens, CurrentUser, Role } from '@/types/common';
import type { LoginInput, RegisterStudentInput } from '@/lib/validation/auth.schemas';
import { api } from './api/client';
import { endpoints } from './api/endpoints';
import { tokenStorage } from './api/tokenStorage';

export interface LoginResponse extends AuthTokens {
  user: CurrentUser;
}

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

/** Mock users: log in with any password. A college code (8 digits) = Student; otherwise the username picks the role. */
function mockUserFor(identifier: string): CurrentUser {
  if (/^\d{8}$/.test(identifier)) {
    return { id: 1, fullName: 'Youssef Ahmed', userName: identifier, roles: ['Student'] };
  }
  const byName: Record<string, Role> = {
    doctor: 'Doctor', ta: 'TA', admin: 'Admin', library: 'Library', manager: 'Manager',
  };
  const role = byName[identifier.toLowerCase()] ?? 'Admin';
  return { id: 2, fullName: `Demo ${role}`, userName: identifier, roles: [role] };
}

export const authService = {
  async login(input: LoginInput): Promise<LoginResponse> {
    let res: LoginResponse;
    if (env.useMocks) {
      await delay();
      res = {
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
        expiresAt: new Date(Date.now() + 15 * 60_000).toISOString(),
        user: mockUserFor(input.identifier),
      };
    } else {
      res = (await api.post<LoginResponse>(endpoints.auth.login, input)).data;
    }
    tokenStorage.save(res);
    return res;
  },

  async registerStudent(input: Omit<RegisterStudentInput, 'confirmPassword'>): Promise<void> {
    if (env.useMocks) {
      await delay();
      return;
    }
    await api.post(endpoints.auth.registerStudent, input);
  },

  async me(): Promise<CurrentUser> {
    if (env.useMocks) return mockUserFor('20240418');
    return (await api.get<CurrentUser>(endpoints.users.me)).data;
  },

  logout() {
    tokenStorage.clear();
  },
};
