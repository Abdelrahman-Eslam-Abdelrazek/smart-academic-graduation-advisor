export type NotificationCategory = 'Academic' | 'Project' | 'System';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  timestamp: string;
  read: boolean;
  actionLabel?: string;
  targetRoute?: string;
}

