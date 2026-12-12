export type PaceMode = 'Standard' | 'Accelerated' | 'Light';

export type PriorityMode = 'Balanced' | 'Retakes First' | 'Core & GP First';

export interface GeneratedTerm {
  term: string;
  maxLoad: number;
  courses: { code: string; title: string; credits: number; tag?: string }[];
}
