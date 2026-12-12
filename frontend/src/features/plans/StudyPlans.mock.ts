// MOCK DATA — temporary. Replace with the real API call (see src/services) when the backend endpoint is ready.
import type { SavedStudyPlan } from './StudyPlans.types';

export const INITIAL_PLANS: SavedStudyPlan[] = [
  {
    id: 'plan-1',
    name: '4-Year Standard AI Track Plan',
    createdAt: '2026-06-25',
    targetGraduation: 'Spring 2028',
    specialization: 'Artificial Intelligence',
    status: 'Active',
    feasibility: 'Feasible',
    totalPlannedHours: 38,
    semesters: [
      {
        term: 'Fall 2026 (15 hrs / Max 21 hrs)',
        credits: 15,
        courses: [
          { code: 'CS 498', title: 'Graduation Project I', credits: 3, tag: 'GP I' },
          { code: 'CS 311', title: 'Artificial Intelligence', credits: 3 },
          { code: 'CS 312', title: 'Distributed Systems', credits: 3 },
          { code: 'MATH 310', title: 'Numerical Analysis', credits: 3, tag: 'Retake • Max B+' },
          { code: 'CS 313', title: 'Embedded Systems', credits: 3, tag: 'Elective' },
        ],
      },
      {
        term: 'Spring 2027 (15 hrs / Max 21 hrs)',
        credits: 15,
        courses: [
          { code: 'CS 499', title: 'Graduation Project II', credits: 3, tag: 'GP II' },
          { code: 'CS 422', title: 'Computer Vision & Deep Learning', credits: 3, tag: 'Elective' },
          { code: 'CS 340', title: 'Theory of Computation', credits: 3, tag: 'Retake • Max C+' },
          { code: 'CS 415', title: 'Human-Computer Interaction', credits: 3 },
          { code: 'ELEC 310', title: 'Cloud Architecture', credits: 3, tag: 'Elective' },
        ],
      },
      {
        term: 'Fall 2027 (8 hrs / Remaining Graduation Hours)',
        credits: 8,
        courses: [
          { code: 'CS 430', title: 'Information Security', credits: 3 },
          { code: 'CS 445', title: 'Natural Language Processing', credits: 3, tag: 'Elective' },
          { code: 'HUM 401', title: 'Professional Ethics & Law', credits: 2 },
        ],
      },
    ],
  },
  {
    id: 'plan-2',
    name: 'Accelerated Graduation Plan (With Summer 2027)',
    createdAt: '2026-06-26',
    targetGraduation: 'Summer 2027',
    specialization: 'Artificial Intelligence',
    status: 'Draft',
    feasibility: 'Feasible',
    totalPlannedHours: 38,
    semesters: [
      {
        term: 'Fall 2026 (18 hrs / Max 21 hrs)',
        credits: 18,
        courses: [
          { code: 'CS 498', title: 'Graduation Project I', credits: 3, tag: 'GP I' },
          { code: 'CS 311', title: 'Artificial Intelligence', credits: 3 },
          { code: 'CS 312', title: 'Distributed Systems', credits: 3 },
          { code: 'MATH 310', title: 'Numerical Analysis', credits: 3, tag: 'Retake • Max B+' },
          { code: 'CS 340', title: 'Theory of Computation', credits: 3, tag: 'Retake • Max C+' },
          { code: 'CS 313', title: 'Embedded Systems', credits: 3, tag: 'Elective' },
        ],
      },
      {
        term: 'Spring 2027 (14 hrs / Max 21 hrs)',
        credits: 14,
        courses: [
          { code: 'CS 499', title: 'Graduation Project II', credits: 3, tag: 'GP II' },
          { code: 'CS 422', title: 'Computer Vision & Deep Learning', credits: 3, tag: 'Elective' },
          { code: 'CS 430', title: 'Information Security', credits: 3 },
          { code: 'CS 415', title: 'Human-Computer Interaction', credits: 3 },
          { code: 'HUM 401', title: 'Professional Ethics & Law', credits: 2 },
        ],
      },
      {
        term: 'Summer 2027 (6 hrs / Max 6 hrs)',
        credits: 6,
        courses: [
          { code: 'ELEC 310', title: 'Cloud Architecture', credits: 3, tag: 'Elective' },
          { code: 'CS 445', title: 'Natural Language Processing', credits: 3, tag: 'Elective' },
        ],
      },
    ],
  },
];
