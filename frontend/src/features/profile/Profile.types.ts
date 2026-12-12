import type { DataSource, Role, Specialization } from "@/types/common";

export type { DataSource };

export type UserRole = Role;

export type GraduationTarget = '3' | '3.5' | '4';

export type SpecializationOption = Specialization;

export interface ProfileRecord {
  fullName: string;
  email: string;
  roles: UserRole[];
  collegeCode?: string;
  admissionYear?: number;
  currentLevel?: string;
  academicAdvisorName?: string | null;
  dataSource: DataSource;
  phone: string;
  graduationTarget: GraduationTarget;
  summerPreference: boolean;
  specializations: SpecializationOption[];
  whatsappUrl: string;
  emailNotifications: boolean;
  browserPushNotifications: boolean;
}

