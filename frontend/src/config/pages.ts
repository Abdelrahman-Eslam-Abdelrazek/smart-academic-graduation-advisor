// The page registry: every page from "Pages-and-Sections-Guide.docx" (docs/) in one list.
// The router and the sidebar are both built from this file, so a new page is added HERE first.
//
// To build a page that is still "todo":
//   1. Create it in src/features/<feature>/<Name>Page.tsx
//   2. Register its component in src/app/router.tsx (IMPLEMENTED_PAGES)
//   3. Nothing else: the route and the sidebar link already exist.

import type { LucideIcon } from 'lucide-react';
import {
  Activity, Archive, BarChart3, Bell, BookOpen, Bot, Briefcase, Calendar, CalendarClock, ClipboardCheck,
  ClipboardList, Database, FileCheck2, FileText, FolderOpen, Gauge, GraduationCap, Layers, LayoutDashboard,
  Lightbulb, Mail, MessageSquare, Network, ScrollText, Settings, ShieldCheck, Sparkles, Upload, User,
  UserCheck, Users,
} from 'lucide-react';
import type { Role } from '@/types/common';

export type PageOwner = 'Hossam' | 'Marwan';

export interface PageDef {
  /** Code from the pages guide, e.g. "B3". Used in tasks, branches and commits. */
  code: string;
  title: string;
  path: string;
  roles: Role[] | 'public' | 'any';
  icon: LucideIcon;
  owner: PageOwner;
}

const ALL: Role[] = ['Student', 'Doctor', 'TA', 'Admin', 'Library', 'Manager'];

export const PAGES: PageDef[] = [
  // A — account and shared pages
  { code: 'A1', title: 'Login', path: '/login', roles: 'public', icon: User, owner: 'Hossam' },
  { code: 'A2', title: 'Student Registration', path: '/register', roles: 'public', icon: User, owner: 'Hossam' },
  { code: 'A3', title: 'Forgot Password', path: '/forgot-password', roles: 'public', icon: User, owner: 'Hossam' },
  { code: 'A4', title: 'Reset Password', path: '/reset-password', roles: 'public', icon: User, owner: 'Hossam' },
  { code: 'A5', title: 'Profile', path: '/profile', roles: 'any', icon: User, owner: 'Hossam' },
  { code: 'A6', title: 'Notifications', path: '/notifications', roles: 'any', icon: Bell, owner: 'Hossam' },
  { code: 'A7', title: 'Chat', path: '/chat', roles: ['Student', 'Doctor', 'TA'], icon: MessageSquare, owner: 'Marwan' },

  // B — student academic (Smart Academic Advisor)
  { code: 'B1', title: 'Dashboard', path: '/student/dashboard', roles: ['Student'], icon: LayoutDashboard, owner: 'Hossam' },
  { code: 'B2', title: 'Academic Record', path: '/student/record', roles: ['Student'], icon: FileText, owner: 'Hossam' },
  { code: 'B3', title: 'Courses', path: '/student/courses', roles: ['Student'], icon: BookOpen, owner: 'Hossam' },
  { code: 'B4', title: 'Course Detail', path: '/student/courses/:code', roles: 'any', icon: BookOpen, owner: 'Hossam' },
  { code: 'B5', title: 'Generate Study Plan', path: '/student/plans/new', roles: ['Student'], icon: ClipboardList, owner: 'Hossam' },
  { code: 'B6', title: 'Study Plans', path: '/student/plans', roles: ['Student', 'Doctor'], icon: ClipboardList, owner: 'Hossam' },
  { code: 'B7', title: 'Simulation', path: '/student/simulation', roles: ['Student'], icon: Activity, owner: 'Hossam' },
  { code: 'B8', title: 'Registration', path: '/student/registration', roles: ['Student'], icon: Calendar, owner: 'Hossam' },

  // C — student graduation project (GPIR)
  { code: 'C1', title: 'My Team', path: '/project/team', roles: ['Student'], icon: Users, owner: 'Marwan' },
  { code: 'C2', title: 'Find Members', path: '/project/team/find', roles: ['Student'], icon: Users, owner: 'Marwan' },
  { code: 'C3', title: 'Invitations', path: '/project/invitations', roles: ['Student'], icon: Mail, owner: 'Marwan' },
  { code: 'C4', title: 'Recommend Ideas', path: '/project/recommend', roles: ['Student'], icon: Sparkles, owner: 'Marwan' },
  { code: 'C5', title: 'Idea Bank', path: '/project/ideas', roles: ALL, icon: Lightbulb, owner: 'Marwan' },
  { code: 'C6', title: 'Proposal', path: '/project/proposal', roles: ['Student'], icon: FileCheck2, owner: 'Marwan' },
  { code: 'C7', title: 'Project', path: '/project', roles: ['Student'], icon: Briefcase, owner: 'Marwan' },
  { code: 'C8', title: 'Time Plan', path: '/project/time-plan', roles: ['Student'], icon: CalendarClock, owner: 'Marwan' },
  { code: 'C9', title: 'Documentation', path: '/project/documentation', roles: ['Student'], icon: Upload, owner: 'Marwan' },
  { code: 'C10', title: 'Previous Projects', path: '/archive', roles: ALL, icon: FolderOpen, owner: 'Hossam' },

  // D — doctor
  { code: 'D1', title: 'Dashboard', path: '/doctor/dashboard', roles: ['Doctor'], icon: LayoutDashboard, owner: 'Marwan' },
  { code: 'D2', title: 'Supervision Requests', path: '/doctor/supervision-requests', roles: ['Doctor'], icon: UserCheck, owner: 'Marwan' },
  { code: 'D3', title: 'Idea Reviews', path: '/doctor/reviews/ideas', roles: ['Doctor'], icon: ClipboardCheck, owner: 'Marwan' },
  { code: 'D4', title: 'Time Plans', path: '/doctor/reviews/time-plans', roles: ['Doctor'], icon: CalendarClock, owner: 'Marwan' },
  { code: 'D5', title: 'My Projects', path: '/doctor/projects', roles: ['Doctor'], icon: Briefcase, owner: 'Marwan' },
  { code: 'D6', title: 'Idea Bank', path: '/doctor/ideas', roles: ['Doctor'], icon: Lightbulb, owner: 'Marwan' },
  { code: 'D7', title: 'Advisees', path: '/doctor/advisees', roles: ['Doctor'], icon: GraduationCap, owner: 'Marwan' },

  // E — TA
  { code: 'E1', title: 'Dashboard', path: '/ta/dashboard', roles: ['TA'], icon: LayoutDashboard, owner: 'Hossam' },
  { code: 'E2', title: 'Idea Reviews', path: '/ta/reviews/ideas', roles: ['TA'], icon: ClipboardCheck, owner: 'Hossam' },
  { code: 'E3', title: 'Time Plans', path: '/ta/reviews/time-plans', roles: ['TA'], icon: CalendarClock, owner: 'Hossam' },

  // F — admin
  { code: 'F1', title: 'Dashboard', path: '/admin/dashboard', roles: ['Admin'], icon: LayoutDashboard, owner: 'Marwan' },
  { code: 'F2', title: 'Approvals', path: '/admin/approvals', roles: ['Admin'], icon: ShieldCheck, owner: 'Marwan' },
  { code: 'F3', title: 'Students & Teams', path: '/admin/teams', roles: ['Admin'], icon: Users, owner: 'Marwan' },
  { code: 'F4', title: 'Users', path: '/admin/users', roles: ['Admin'], icon: User, owner: 'Marwan' },
  { code: 'F5', title: 'Terms & Offerings', path: '/admin/terms', roles: ['Admin'], icon: Calendar, owner: 'Hossam' },
  { code: 'F6', title: 'Catalog', path: '/admin/catalog', roles: ['Admin'], icon: BookOpen, owner: 'Hossam' },
  { code: 'F7', title: 'Specializations', path: '/admin/specializations', roles: ['Admin'], icon: Layers, owner: 'Hossam' },
  { code: 'F8', title: 'Course Content', path: '/admin/course-content', roles: ['Admin'], icon: FileText, owner: 'Hossam' },
  { code: 'F9', title: 'Regulations', path: '/admin/regulations', roles: ['Admin'], icon: ScrollText, owner: 'Hossam' },
  { code: 'F10', title: 'Settings', path: '/admin/settings', roles: ['Admin'], icon: Settings, owner: 'Marwan' },
  { code: 'F11', title: 'University', path: '/admin/university', roles: ['Admin'], icon: Network, owner: 'Marwan' },
  { code: 'F12', title: 'Imports', path: '/admin/imports', roles: ['Admin', 'Library'], icon: Upload, owner: 'Marwan' },
  { code: 'F13', title: 'Audit', path: '/admin/audit', roles: ['Admin', 'Manager'], icon: ShieldCheck, owner: 'Marwan' },
  { code: 'F14', title: 'Reports', path: '/admin/reports', roles: ['Admin', 'Manager'], icon: BarChart3, owner: 'Marwan' },
  { code: 'F15', title: 'Knowledge', path: '/admin/knowledge', roles: ['Admin'], icon: Database, owner: 'Hossam' },

  // G — library
  { code: 'G1', title: 'Dashboard', path: '/library/dashboard', roles: ['Library'], icon: LayoutDashboard, owner: 'Marwan' },
  { code: 'G2', title: 'Archive Queue', path: '/library/archive-queue', roles: ['Library'], icon: Archive, owner: 'Marwan' },
  { code: 'G3', title: 'Previous Projects Registry', path: '/library/previous-projects', roles: ['Library'], icon: FolderOpen, owner: 'Marwan' },

  // H — manager
  { code: 'H1', title: 'Dashboard', path: '/manager/dashboard', roles: ['Manager'], icon: LayoutDashboard, owner: 'Hossam' },
  { code: 'H2', title: 'Capacity', path: '/manager/capacity', roles: ['Manager'], icon: Gauge, owner: 'Hossam' },
  { code: 'H3', title: 'Reminders', path: '/manager/reminders', roles: ['Manager'], icon: Bell, owner: 'Hossam' },

  // I — assistant (I2 is the floating side panel component, not a route)
  { code: 'I1', title: 'Assistant', path: '/assistant', roles: 'any', icon: Bot, owner: 'Hossam' },
];

export const PAGE_BY_CODE: Record<string, PageDef> = Object.fromEntries(PAGES.map((p) => [p.code, p]));

/** Sidebar items per role, in the order given by the pages guide. */
export const SIDEBAR_BY_ROLE: Record<Role, string[]> = {
  Student: ['B1', 'B2', 'B3', 'B6', 'B7', 'B8', 'C1', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'C9', 'C10', 'A7', 'I1'],
  Doctor: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7', 'C10', 'A7', 'I1'],
  TA: ['E1', 'E2', 'E3', 'C10', 'A7', 'I1'],
  Admin: ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', 'F13', 'F14', 'F15', 'I1'],
  Library: ['G1', 'G2', 'G3', 'F12', 'I1'],
  Manager: ['H1', 'H2', 'H3', 'F13', 'F14', 'I1'],
};

/** Where each role lands after login. */
export const HOME_BY_ROLE: Record<Role, string> = {
  Student: '/student/dashboard',
  Doctor: '/doctor/dashboard',
  TA: '/ta/dashboard',
  Admin: '/admin/dashboard',
  Library: '/library/dashboard',
  Manager: '/manager/dashboard',
};

/** Which design-system template each not-yet-built page starts from (see /design-system and docs/DESIGN_SYSTEM.md). */
export type PageTemplate = 'dashboard' | 'list' | 'detail' | 'review' | 'form' | 'custom';

export const TEMPLATE_BY_CODE: Record<string, PageTemplate> = {
  A3: 'form', A4: 'form', A7: 'custom',
  C1: 'detail', C2: 'list', C3: 'list', C4: 'custom', C5: 'list', C6: 'form', C7: 'detail', C8: 'form', C9: 'form', C10: 'list',
  D1: 'dashboard', D2: 'review', D3: 'review', D4: 'review', D5: 'list', D6: 'list', D7: 'list',
  E1: 'dashboard', E2: 'review', E3: 'review',
  F1: 'dashboard', F2: 'review', F3: 'list', F4: 'list', F5: 'list', F6: 'list', F7: 'form', F8: 'list', F9: 'form',
  F10: 'form', F11: 'custom', F12: 'list', F13: 'list', F14: 'custom', F15: 'custom',
  G1: 'dashboard', G2: 'review', G3: 'list',
  H1: 'dashboard', H2: 'list', H3: 'list',
  I1: 'custom',
};
