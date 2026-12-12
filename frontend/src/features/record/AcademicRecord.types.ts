export type AttemptStatus = 'Passed' | 'Failed' | 'Withdrawn-F' | 'Incomplete' | 'In progress';

import type { DataSource } from '@/types/common';

export type DataSourceType = DataSource;

export interface CourseAttempt {
  id: string;
  code: string;
  title: string;
  credits: number;
  term: string;
  percentage: number | null;
  letter: string;
  gradePoints: number | null;
  status: AttemptStatus;
  attemptNumber: number;
  countsInCgpa: boolean;
  supersededByTerm?: string;
  maxRetakeGrade?: 'B+' | 'C+' | 'D+';
  dataSource: DataSourceType;
}

export interface ClassificationHistoryRow {
  date: string;
  term: string;
  cgpa: number;
  previousCategory: string;
  newCategory: string;
  reason: string;
  dataSource: DataSourceType;
}
