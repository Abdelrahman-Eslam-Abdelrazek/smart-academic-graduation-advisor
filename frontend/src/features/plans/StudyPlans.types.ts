export interface SemesterBlock {
  term: string;
  credits: number;
  courses: { code: string; title: string; credits: number; tag?: string }[];
}

export interface SavedStudyPlan {
  id: string;
  name: string;
  createdAt: string;
  targetGraduation: string;
  specialization: string;
  status: 'Active' | 'Draft';
  feasibility: 'Feasible' | 'Needs Review';
  totalPlannedHours: number;
  semesters: SemesterBlock[];
}
