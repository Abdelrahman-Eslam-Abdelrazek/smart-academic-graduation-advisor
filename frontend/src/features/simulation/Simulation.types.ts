export type LetterGrade = 'A+' | 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D+' | 'D' | 'F';

export interface SimulatedCourse {
  id: string;
  code: string;
  title: string;
  credits: number;
  expectedGrade: LetterGrade;
  isRetake: boolean;
  maxRetakeGrade?: LetterGrade;
  previousPoints?: number;
}
