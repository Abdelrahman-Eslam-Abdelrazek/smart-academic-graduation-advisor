// MOCK DATA — temporary. Replace with the real API call (see src/services) when the backend endpoint is ready.
import type { NotificationItem } from './Notifications.types';

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Registration Eligibility Ready for Next Term',
    message:
      'Your plan alignment check for 15 credit hours is ready. Review prerequisites before registering in the university portal.',
    category: 'Academic',
    timestamp: '18 mins ago',
    read: false,
    actionLabel: 'Open Registration',
    targetRoute: '/student/registration',
  },
  {
    id: 'notif-2',
    title: 'Graduation Project Team Invitation Received',
    message:
      'Omar Khaled invited you to join team "Smart Campus Telemetry" for CS 498 Graduation Project I.',
    category: 'Project',
    timestamp: '1 hour ago',
    read: false,
    actionLabel: 'View Invitations',
    targetRoute: '/project/invitations',
  },
  {
    id: 'notif-3',
    title: 'University Record Snapshot Updated',
    message:
      'Earned hours and course statuses were refreshed from the latest student academic snapshot.',
    category: 'System',
    timestamp: 'Yesterday, 09:00 PM',
    read: true,
    actionLabel: 'View Record',
    targetRoute: '/student/record',
  },
  {
    id: 'notif-4',
    title: 'New Study Plan Comparison Available',
    message:
      'A 4-year track plan with balanced elective credits is ready to compare against your active plan.',
    category: 'Academic',
    timestamp: '2 days ago',
    read: true,
    actionLabel: 'Compare Plans',
    targetRoute: '/student/plans',
  },
];
