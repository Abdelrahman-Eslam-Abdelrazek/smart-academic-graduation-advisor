// MOCK DATA — temporary. Replace with the real API call (see src/services) when the backend endpoint is ready.
import type { LetterGrade, SimulatedCourse } from './Simulation.types';

export const GRADE_POINTS: Record<LetterGrade, number> = {
  'A+': 4.0,
  A: 4.0,
  'A-': 3.7,
  'B+': 3.3,
  B: 3.0,
  'B-': 2.7,
  'C+': 2.3,
  C: 2.0,
  'C-': 1.7,
  'D+': 1.3,
  D: 1.0,
  F: 0.0,
};

export const ALL_GRADES: LetterGrade[] = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'F'];

export const DEFAULT_SIM_COURSES: SimulatedCourse[] = [
  {
    id: 'sim-1',
    code: 'CS 498',
    title: 'Graduation Project I',
    credits: 3,
    expectedGrade: 'A',
    isRetake: false,
  },
  {
    id: 'sim-2',
    code: 'CS 311',
    title: 'Artificial Intelligence',
    credits: 3,
    expectedGrade: 'A-',
    isRetake: false,
  },
  {
    id: 'sim-3',
    code: 'CS 312',
    title: 'Distributed Systems',
    credits: 3,
    expectedGrade: 'B+',
    isRetake: false,
  },
  {
    id: 'sim-4',
    code: 'MATH 310',
    title: 'Numerical Analysis',
    credits: 3,
    expectedGrade: 'B+',
    isRetake: true,
    maxRetakeGrade: 'B+',
    previousPoints: 0.0,
  },
  {
    id: 'sim-5',
    code: 'CS 313',
    title: 'Embedded Systems',
    credits: 3,
    expectedGrade: 'A',
    isRetake: false,
  },
];
