import type { NotificationCategory } from './Notifications.types';

export function getCategoryCardStyles(category: NotificationCategory, read: boolean) {
  switch (category) {
    case 'Academic':
      return {
        border: read ? 'border-sky-200/80' : 'border-sky-300',
        bg: read ? 'bg-sky-50/45' : 'bg-gradient-to-br from-sky-100/80 to-sky-50',
        badge: 'bg-sky-100 text-sky-900 border-sky-200',
      };
    case 'Project':
      return {
        border: read ? 'border-amber-200/80' : 'border-amber-300',
        bg: read ? 'bg-amber-50/45' : 'bg-gradient-to-br from-amber-100/80 to-amber-50',
        badge: 'bg-amber-100 text-amber-950 border-amber-300',
      };
    case 'System':
    default:
      return {
        border: read ? 'border-indigo-200/80' : 'border-indigo-300',
        bg: read ? 'bg-indigo-50/45' : 'bg-gradient-to-br from-indigo-100/80 to-indigo-50',
        badge: 'bg-indigo-100 text-indigo-900 border-indigo-200',
      };
  }
}
