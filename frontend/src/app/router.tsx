import { lazy, Suspense, type ComponentType } from 'react';
import type { Role } from '@/types/common';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PAGES, HOME_BY_ROLE } from '@/config/pages';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/routing/ProtectedRoute';
import { ComingSoonPage } from '@/components/common/ComingSoonPage';
import { StatusPage } from '@/features/errors/StatusPage';
import { useAuth } from '@/features/auth/useAuth';

// Pages are lazy-loaded: each page becomes its own JS file, so the first load stays small.
const LoginPage = lazy(() => import('@/features/auth/LoginPage').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('@/features/auth/RegisterPage').then((m) => ({ default: m.RegisterPage })));
const DashboardPage = lazy(() => import('@/features/dashboard/DashboardPage').then((m) => ({ default: m.DashboardPage })));
const AcademicRecordPage = lazy(() => import('@/features/record/AcademicRecordPage').then((m) => ({ default: m.AcademicRecordPage })));
const CoursesPage = lazy(() => import('@/features/courses/CoursesPage').then((m) => ({ default: m.CoursesPage })));
const CourseDetailPage = lazy(() => import('@/features/courses/CourseDetailPage').then((m) => ({ default: m.CourseDetailPage })));
const StudyPlansPage = lazy(() => import('@/features/plans/StudyPlansPage').then((m) => ({ default: m.StudyPlansPage })));
const StudyPlanGeneratorPage = lazy(() => import('@/features/plans/StudyPlanGeneratorPage').then((m) => ({ default: m.StudyPlanGeneratorPage })));
const SimulationPage = lazy(() => import('@/features/simulation/SimulationPage').then((m) => ({ default: m.SimulationPage })));
const RegistrationPage = lazy(() => import('@/features/registration/RegistrationPage').then((m) => ({ default: m.RegistrationPage })));
const ProfilePage = lazy(() => import('@/features/profile/ProfilePage').then((m) => ({ default: m.ProfilePage })));
const NotificationsPage = lazy(() => import('@/features/notifications/NotificationsPage').then((m) => ({ default: m.NotificationsPage })));

// Design system (style guide + page templates) — for developers, open /design-system.
const DesignSystemPage = lazy(() => import('@/features/design-system/DesignSystemPage').then((m) => ({ default: m.DesignSystemPage })));
const DS_TEMPLATES: Record<string, ComponentType> = {
  dashboard: lazy(() => import('@/features/design-system/templates/DashboardTemplate').then((m) => ({ default: m.DashboardTemplate }))),
  list: lazy(() => import('@/features/design-system/templates/ListTemplate').then((m) => ({ default: m.ListTemplate }))),
  detail: lazy(() => import('@/features/design-system/templates/DetailTemplate').then((m) => ({ default: m.DetailTemplate }))),
  review: lazy(() => import('@/features/design-system/templates/ReviewTemplate').then((m) => ({ default: m.ReviewTemplate }))),
  form: lazy(() => import('@/features/design-system/templates/FormTemplate').then((m) => ({ default: m.FormTemplate }))),
};

/**
 * Pages that are built, by their code in src/config/pages.ts.
 * Every other page in the registry automatically shows a "Coming soon" placeholder.
 */
const IMPLEMENTED_PAGES: Record<string, ComponentType> = {
  A1: LoginPage,
  A2: RegisterPage,
  A5: ProfilePage,
  A6: NotificationsPage,
  B1: DashboardPage,
  B2: AcademicRecordPage,
  B3: CoursesPage,
  B4: CourseDetailPage,
  B5: StudyPlanGeneratorPage,
  B6: StudyPlansPage,
  B7: SimulationPage,
  B8: RegistrationPage,
};

function PageLoader() {
  return <div className="p-6 text-sm text-slate-500">Loading…</div>;
}

function HomeRedirect() {
  const { activeRole } = useAuth();
  return <Navigate to={activeRole ? HOME_BY_ROLE[activeRole] : '/login'} replace />;
}

export function AppRoutes() {
  const publicPages = PAGES.filter((p) => p.roles === 'public');
  const privatePages = PAGES.filter((p) => p.roles !== 'public');

  const render = (code: string) => {
    const Page = IMPLEMENTED_PAGES[code];
    const def = PAGES.find((p) => p.code === code)!;
    return Page ? (
      <Suspense fallback={<PageLoader />}>
        <Page />
      </Suspense>
    ) : (
      <ComingSoonPage page={def} />
    );
  };

  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />

      {publicPages.map((p) => (
        <Route key={p.code} path={p.path} element={render(p.code)} />
      ))}

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          {privatePages.map((p) => (
            <Route
              key={p.code}
              element={<ProtectedRoute roles={p.roles === 'any' ? undefined : (p.roles as Role[])} />}
            >
              <Route path={p.path} element={render(p.code)} />
            </Route>
          ))}
          <Route path="/design-system" element={<Suspense fallback={<PageLoader />}><DesignSystemPage /></Suspense>} />
          {Object.entries(DS_TEMPLATES).map(([name, Template]) => (
            <Route
              key={name}
              path={`/design-system/templates/${name}`}
              element={<Suspense fallback={<PageLoader />}><Template /></Suspense>}
            />
          ))}
        </Route>
      </Route>

      <Route path="/403" element={<StatusPage kind="403" />} />
      <Route path="/500" element={<StatusPage kind="500" />} />
      <Route path="/session-expired" element={<StatusPage kind="session-expired" />} />
      <Route path="*" element={<StatusPage kind="404" />} />
    </Routes>
  );
}
