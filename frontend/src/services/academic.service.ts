// Academic (SAA) service — the pattern to copy when you connect a page to the backend.
//
//   1. Define the response type (match the backend DTO / OpenAPI).
//   2. Add a function here: mock branch + real `api.get(...)` branch.
//   3. In the page, call it through TanStack Query:
//        const { data, isLoading, error } = useQuery({ queryKey: ['academic', 'summary'], queryFn: academicService.getSummary });
//   4. Render the 3 states every list/page needs: Loading, Empty, Error.

import { env } from '@/config/env';
import type { DataSource } from '@/types/common';
import { api } from './api/client';
import { endpoints } from './api/endpoints';

export interface AcademicSummary {
  cgpa: number | null;
  category: 'A' | 'B' | 'C' | 'D' | null;
  earnedHours: number;
  attemptedHours: number;
  level: number;
  maxCreditHours: number;
  compulsoryEarned: number;
  electiveEarned: number;
  dataSource: DataSource;
  lastSyncedAt: string;
}

const MOCK_SUMMARY: AcademicSummary = {
  cgpa: 3.42,
  category: 'A',
  earnedHours: 98,
  attemptedHours: 104,
  level: 3,
  maxCreditHours: 21,
  compulsoryEarned: 78,
  electiveEarned: 20,
  dataSource: 'Dummy',
  lastSyncedAt: new Date().toISOString(),
};

export const academicService = {
  async getSummary(): Promise<AcademicSummary> {
    if (env.useMocks) return MOCK_SUMMARY;
    return (await api.get<AcademicSummary>(endpoints.academic.summary)).data;
  },
};
