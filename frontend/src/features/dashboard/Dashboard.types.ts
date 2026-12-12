export type StudentScenario = 'regular' | 'new_student' | 'probation_sync_warn';

export interface NextTermCourse {
  code: string;
  title: string;
  credits: number;
  availability: 'Available' | 'Unavailable';
  reason: string;
}
