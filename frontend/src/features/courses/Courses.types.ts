export type AvailabilityState = 'Available' | 'Unavailable';

export type CourseType = 'Compulsory' | 'Elective';

export type ReasonCode = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export interface CourseEligibilityItem {
  code: string;
  title: string;
  credits: number;
  level: string;
  semester: 'Fall' | 'Spring' | 'Summer';
  type: CourseType;
  specialization: string;
  status: AvailabilityState;
  isRetakeCandidate?: boolean;
  maxRetakeGrade?: 'B+' | 'C+' | 'D+';
  concurrentNote?: string;
  reasonCode?: ReasonCode;
  reasonLabel?: string;
  missingItem?: string;
  whatToDo?: string;
}
