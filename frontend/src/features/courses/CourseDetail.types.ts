export interface PrereqNode {
  code: string;
  title: string;
  studentStatus: 'Passed' | 'Failed' | 'Not Taken';
  grade?: string;
}

export interface CourseDetailData {
  slug: string;
  code: string;
  title: string;
  credits: number;
  level: string;
  semester: string;
  type: 'Compulsory' | 'Elective';
  specialization: string;
  description: string;
  status: 'Available' | 'Unavailable';
  eligibilityReason: string;
  whatToDo: string;
  concurrentAllowed?: boolean;
  maxRetakeGrade?: 'B+' | 'C+' | 'D+';
  previousAttempts: { term: string; attempt: number; grade: string; status: string }[];
  prerequisites: PrereqNode[];
  dependents: { code: string; title: string; level: string }[];
}
