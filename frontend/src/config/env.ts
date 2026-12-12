// Single place that reads Vite environment variables. Import `env` instead of using import.meta.env directly.

export const env = {
  /** When true, services return mock data and never call the backend. */
  useMocks: (import.meta.env.VITE_USE_MOCKS ?? 'true') === 'true',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api/v1',
} as const;
