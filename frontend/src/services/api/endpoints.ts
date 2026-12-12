// All backend routes (under /api/v1) in one place, taken from the design document (section 3.4).
// When the backend publishes OpenAPI, check the names here against it.

export const endpoints = {
  auth: {
    login: '/auth/login',
    refresh: '/auth/refresh',
    registerStudent: '/auth/register-student',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
    changePassword: '/auth/change-password',
  },
  users: {
    me: '/users/me',
    notificationSettings: '/users/me/notification-settings',
  },
  students: {
    me: '/students/me',
    available: '/students/available',
  },
  notifications: {
    list: '/notifications',
    read: (id: number) => `/notifications/${id}/read`,
    readAll: '/notifications/read-all',
  },
  academic: {
    summary: '/me/academic',
    attempts: '/me/academic/attempts',
    classificationHistory: '/me/academic/classification-history',
    eligibility: '/me/eligibility',
    courseEligibility: (courseId: number) => `/me/eligibility/${courseId}`,
    projectStatus: '/me/project-status',
  },
  courses: {
    list: '/courses',
    byId: (id: number | string) => `/courses/${id}`,
    graph: (id: number | string) => `/courses/${id}/graph`,
  },
  plans: {
    list: '/plans',
    generate: '/plans/generate',
    byId: (id: number) => `/plans/${id}`,
    activate: (id: number) => `/plans/${id}/activate`,
    pdf: (id: number) => `/plans/${id}/pdf`,
  },
  simulations: {
    list: '/simulations',
    byId: (id: number) => `/simulations/${id}`,
  },
  registrations: '/registrations',
  university: {
    status: '/university/status',
  },
  // GPIR, admin, library and assistant endpoints: add them here when you build those pages.
} as const;
