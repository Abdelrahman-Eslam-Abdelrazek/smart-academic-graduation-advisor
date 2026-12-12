// MOCK DATA — temporary. Replace with the real API call (see src/services) when the backend endpoint is ready.
import type { CourseDetailData } from './CourseDetail.types';

export const COURSE_CATALOG: Record<string, CourseDetailData> = {
  'cs-498': {
    slug: 'cs-498',
    code: 'CS 498',
    title: 'Graduation Project I',
    credits: 3,
    level: 'Level 4',
    semester: 'Fall',
    type: 'Compulsory',
    specialization: 'AI',
    description:
      'First phase of the senior capstone project covering problem formulation, literature review, system architecture, and SRS/design deliverables under faculty supervision.',
    status: 'Available',
    eligibilityReason:
      'Eligible: You have 98 earned credit hours (meets the mandatory >= 95 earned hours rule) and valid academic standing.',
    whatToDo: 'Include CS 498 in your Fall study plan and submit your team proposal in C5.',
    previousAttempts: [],
    prerequisites: [
      { code: 'CS 310', title: 'Software Engineering', studentStatus: 'Passed', grade: 'B+' },
      { code: 'CS 305', title: 'Database Systems I', studentStatus: 'Passed', grade: 'A' },
    ],
    dependents: [
      { code: 'CS 499', title: 'Graduation Project II', level: 'Level 4 • Spring' },
    ],
  },
  'cs-311': {
    slug: 'cs-311',
    code: 'CS 311',
    title: 'Artificial Intelligence',
    credits: 3,
    level: 'Level 3',
    semester: 'Fall',
    type: 'Compulsory',
    specialization: 'AI',
    description:
      'Foundations of intelligent agents, heuristic search, constraint satisfaction, knowledge representation, probabilistic reasoning, and introductory machine learning.',
    status: 'Available',
    eligibilityReason:
      'Eligible: All prerequisite courses (CS 210, MATH 240) are passed and the course is offered in Fall.',
    whatToDo: 'Available for your upcoming Fall term plan.',
    previousAttempts: [],
    prerequisites: [
      { code: 'CS 210', title: 'Data Structures & Algorithms', studentStatus: 'Passed', grade: 'A' },
      { code: 'MATH 240', title: 'Probability & Statistics', studentStatus: 'Passed', grade: 'B+' },
    ],
    dependents: [
      { code: 'CS 422', title: 'Computer Vision & Deep Learning', level: 'Level 4 • Fall' },
      { code: 'CS 425', title: 'Natural Language Processing', level: 'Level 4 • Spring' },
    ],
  },
  'math-310': {
    slug: 'math-310',
    code: 'MATH 310',
    title: 'Numerical Analysis',
    credits: 3,
    level: 'Level 3',
    semester: 'Fall',
    type: 'Compulsory',
    specialization: 'AI',
    description:
      'Numerical methods for root finding, linear systems, interpolation, numerical differentiation/integration, and ordinary differential equations.',
    status: 'Available',
    eligibilityReason:
      'Eligible (Retake Candidate): Previously failed in Spring 2026 (Attempt #1). Retake is permitted with a maximum grade cap of B+ (BR-9).',
    whatToDo:
      'Prioritize retaking MATH 310 to recover 3 credit hours and replace the F in your CGPA calculation.',
    maxRetakeGrade: 'B+',
    previousAttempts: [
      { term: 'Spring 2026', attempt: 1, grade: 'F (44%)', status: 'Failed' },
    ],
    prerequisites: [
      { code: 'MATH 101', title: 'Calculus I', studentStatus: 'Passed', grade: 'B' },
    ],
    dependents: [
      { code: 'CS 355', title: 'Scientific Computing', level: 'Level 4 • Spring' },
    ],
  },
  'cs-422': {
    slug: 'cs-422',
    code: 'CS 422',
    title: 'Computer Vision & Deep Learning',
    credits: 3,
    level: 'Level 4',
    semester: 'Fall',
    type: 'Elective',
    specialization: 'AI',
    description:
      'Image processing pipelines, convolutional neural networks, object detection, segmentation, and modern representation learning.',
    status: 'Unavailable',
    eligibilityReason:
      'Unavailable — Reason (A): Required prerequisite CS 311 (Artificial Intelligence) has not been passed yet.',
    whatToDo: 'Complete CS 311 in Fall first, then enroll in CS 422 in a subsequent offering.',
    previousAttempts: [],
    prerequisites: [
      { code: 'CS 311', title: 'Artificial Intelligence', studentStatus: 'Not Taken' },
    ],
    dependents: [],
  },
  'cs-499': {
    slug: 'cs-499',
    code: 'CS 499',
    title: 'Graduation Project II',
    credits: 3,
    level: 'Level 4',
    semester: 'Spring',
    type: 'Compulsory',
    specialization: 'AI',
    description:
      'Implementation, testing, validation, final thesis documentation, and committee defense of the senior graduation project.',
    status: 'Unavailable',
    eligibilityReason:
      'Unavailable — Reason (D): Sequence dependency requires passing CS 498 (Graduation Project I) first.',
    whatToDo: 'Pass CS 498 in Fall to unlock CS 499 in Spring.',
    previousAttempts: [],
    prerequisites: [
      { code: 'CS 498', title: 'Graduation Project I', studentStatus: 'Not Taken' },
    ],
    dependents: [],
  },
  'cs-460': {
    slug: 'cs-460',
    code: 'CS 460',
    title: 'Enterprise Systems Lab',
    credits: 3,
    level: 'Level 4',
    semester: 'Fall',
    type: 'Elective',
    specialization: 'Backend',
    description:
      'Hands-on distributed service architecture, message brokers, observability, and fault-tolerant enterprise backend patterns.',
    status: 'Unavailable',
    eligibilityReason:
      'Unavailable — Reason (F): Prerequisite CS 340 was attempted and failed (WF). Concurrent registration is possible only with academic advisor approval (BR-8).',
    whatToDo:
      'Request advisor approval for concurrent enrollment alongside CS 340 retake (max retake C+).',
    concurrentAllowed: true,
    maxRetakeGrade: 'C+',
    previousAttempts: [],
    prerequisites: [
      { code: 'CS 340', title: 'Theory of Computation', studentStatus: 'Failed', grade: 'WF' },
    ],
    dependents: [],
  },
};
