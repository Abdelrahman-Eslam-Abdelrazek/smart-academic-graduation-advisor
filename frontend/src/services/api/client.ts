// The ONLY axios instance in the app. Every service file uses `api` from here.
// It adds the JWT to each request, refreshes it once on 401, and turns errors into ProblemDetails.

import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { env } from '@/config/env';
import type { AuthTokens, ProblemDetails } from '@/types/common';
import { tokenStorage } from './tokenStorage';

export const api = axios.create({
  baseURL: env.apiBaseUrl,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = tokenStorage.getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let refreshing: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = tokenStorage.getRefreshToken();
  if (!refreshToken) return null;
  try {
    // Plain axios (not `api`) so this call does not loop through the interceptor.
    const { data } = await axios.post<AuthTokens>(`${env.apiBaseUrl}/auth/refresh`, { refreshToken });
    tokenStorage.save(data);
    return data.accessToken;
  } catch {
    tokenStorage.clear();
    return null;
  }
}

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ProblemDetails>) => {
    const original = error.config as (InternalAxiosRequestConfig & { _retried?: boolean }) | undefined;

    if (error.response?.status === 401 && original && !original._retried) {
      original._retried = true;
      refreshing ??= refreshAccessToken().finally(() => (refreshing = null));
      const newToken = await refreshing;
      if (newToken) {
        original.headers.Authorization = `Bearer ${newToken}`;
        return api(original);
      }
      window.location.assign('/session-expired');
    }

    return Promise.reject(toProblemDetails(error));
  },
);

/** Normalises any error into ProblemDetails so pages only handle one shape. */
export function toProblemDetails(error: AxiosError<ProblemDetails>): ProblemDetails {
  if (error.response?.data?.title) return error.response.data;
  if (error.response) {
    return { title: error.message, status: error.response.status };
  }
  return { title: 'Cannot reach the server. Check your connection and try again.', status: 0 };
}
