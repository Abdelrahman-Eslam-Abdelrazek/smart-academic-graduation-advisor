export type AlignmentStatus = 'Aligned & Ready' | 'Prerequisite Block' | 'Needs Advisor Approval';

export interface RegistrationCheckItem {
  code: string;
  title: string;
  credits: number;
  inActivePlan: boolean;
  availableNextTerm: boolean;
  status: AlignmentStatus;
  note: string;
  alternative?: string;
}
