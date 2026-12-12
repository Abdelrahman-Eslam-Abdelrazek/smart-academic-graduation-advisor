// MOCK DATA — temporary. Replace with the real API call (see src/services) when the backend endpoint is ready.
import type { ProfileRecord } from './Profile.types';

export { SPECIALIZATIONS as SPECIALIZATION_OPTIONS } from '@/types/common';

// Mock response shaped like GET /users/me + GET /students/me
export const MOCK_INITIAL_PROFILE: ProfileRecord = {
  fullName: 'Youssef',
  email: 'youssef@university.edu',
  roles: ['Student'],
  collegeCode: '20240418',
  admissionYear: 2024,
  currentLevel: 'Level 3 (Junior)',
  academicAdvisorName: 'Dr. Tarek Mansour',
  dataSource: 'Dummy',
  phone: '01012345678',
  graduationTarget: '4',
  summerPreference: false,
  specializations: ['Backend', 'AI'],
  whatsappUrl: 'https://wa.me/201012345678',
  emailNotifications: true,
  browserPushNotifications: true,
};
