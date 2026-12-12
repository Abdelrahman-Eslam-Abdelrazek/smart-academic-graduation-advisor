// MOCK DATA — temporary. Replace with the real API call (see src/services) when the backend endpoint is ready.
import type { NextTermCourse } from './Dashboard.types';

export const REGULAR_NEXT_COURSES: NextTermCourse[] = [
  {
    code: 'CS 498',
    title: 'Graduation Project I',
    credits: 3,
    availability: 'Available',
    reason: '98 earned hrs >= 95 required',
  },
  {
    code: 'CS 311',
    title: 'Artificial Intelligence',
    credits: 3,
    availability: 'Available',
    reason: 'Prerequisites (CS 210, MATH 240) passed',
  },
  {
    code: 'CS 312',
    title: 'Distributed Systems',
    credits: 3,
    availability: 'Available',
    reason: 'Prerequisite (CS 301) passed',
  },
  {
    code: 'CS 422',
    title: 'Computer Vision & Deep Learning',
    credits: 3,
    availability: 'Unavailable',
    reason: 'Missing prerequisite: CS 311',
  },
  {
    code: 'CS 499',
    title: 'Graduation Project II',
    credits: 3,
    availability: 'Unavailable',
    reason: 'Sequence requires completing CS 498 first',
  },
];

export const NEW_STUDENT_LEVEL1_COURSES: NextTermCourse[] = [
  {
    code: 'CS 101',
    title: 'Introduction to Computer Science',
    credits: 3,
    availability: 'Available',
    reason: 'Level 1 Term 1 Compulsory',
  },
  {
    code: 'CS 102',
    title: 'Structured Programming Fundamentals',
    credits: 3,
    availability: 'Available',
    reason: 'Level 1 Term 1 Compulsory',
  },
  {
    code: 'MATH 101',
    title: 'Calculus I',
    credits: 3,
    availability: 'Available',
    reason: 'Level 1 Term 1 Compulsory',
  },
  {
    code: 'MATH 102',
    title: 'Linear Algebra Basics',
    credits: 3,
    availability: 'Available',
    reason: 'Level 1 Term 1 Compulsory',
  },
  {
    code: 'PHYS 101',
    title: 'Physics & Electronics',
    credits: 3,
    availability: 'Available',
    reason: 'Level 1 Term 1 Compulsory',
  },
  {
    code: 'HUM 101',
    title: 'English & Technical Communication',
    credits: 2,
    availability: 'Available',
    reason: 'Level 1 Term 1 Compulsory',
  },
  {
    code: 'HUM 102',
    title: 'Scientific Thinking & Ethics',
    credits: 2,
    availability: 'Available',
    reason: 'Level 1 Term 1 Compulsory',
  },
];
