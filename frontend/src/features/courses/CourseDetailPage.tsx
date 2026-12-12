import { useNavigate, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Bell, BookOpen, CheckCircle2, Database, GitBranch, History, Lock } from 'lucide-react';
import type { CourseDetailData } from './CourseDetail.types';
import { COURSE_CATALOG } from './CourseDetail.mock';

export function CourseDetailPage() {
  const navigate = useNavigate();
  const { code } = useParams<{ code: string }>();

  const normalizedSlug = (code ?? 'cs-498').toLowerCase();
  const course: CourseDetailData = COURSE_CATALOG[normalizedSlug] ?? {
    slug: normalizedSlug,
    code: normalizedSlug.toUpperCase().replace('-', ' '),
    title: 'Selected Catalog Course',
    credits: 3,
    level: 'Level 3',
    semester: 'Fall',
    type: 'Compulsory',
    specialization: 'General CS',
    description:
      'Catalog course entry evaluated against your current transcript, earned credit hours, and prerequisite rules.',
    status: 'Available',
    eligibilityReason: 'All prerequisite and term availability rules satisfied.',
    whatToDo: 'You can include this course when generating your next study plan.',
    previousAttempts: [],
    prerequisites: [
      { code: 'CS 210', title: 'Data Structures & Algorithms', studentStatus: 'Passed', grade: 'A' },
    ],
    dependents: [],
  };

  return (
    <div className="min-h-screen bg-[#e4e9f1] text-slate-900">

      {/* Main Content */}
      <div className="min-h-screen flex flex-col min-w-0">
        <header className="sticky top-0 z-10 bg-[#f4f6fa]/95 backdrop-blur-xs border-b border-slate-300/90 px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/student/courses')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-semibold text-slate-800 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Courses</span>
            </button>
            <div>
              <p className="text-xs text-slate-500 font-medium">
                Student / Courses / {course.code} (B4)
              </p>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                {course.code} — {course.title}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/90 border border-emerald-300 text-emerald-900 text-xs font-semibold">
              <Database className="w-3.5 h-3.5 text-emerald-700" />
              <span>Source: Dummy • Last Synced: Today, 10:14 AM</span>
            </div>

            <button
              type="button"
              onClick={() => navigate('/notifications')}
              aria-label="Notifications"
              className="relative p-2 rounded-lg border border-slate-300 bg-[#eef2f7] hover:bg-slate-200/80 text-slate-700 cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-amber-500 absolute top-1.5 right-1.5" />
            </button>

            <div className="flex items-center gap-2.5 pl-1">
              <div className="w-8 h-8 rounded-full bg-amber-200 border border-amber-400 flex items-center justify-center text-xs font-bold text-amber-950">
                Y
              </div>
              <div className="leading-tight">
                <p className="text-xs font-bold text-slate-900">Youssef</p>
                <p className="text-[11px] text-slate-500">98 Earned Hrs • Cat A</p>
              </div>
            </div>
          </div>
        </header>

        <main className="p-6 space-y-5 max-w-[1440px] w-full mx-auto">
          {/* Top Overview + Eligibility */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <section className="lg:col-span-7 bg-[#eef2f8] rounded-xl border border-slate-300 p-5 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <BookOpen className="w-4 h-4 text-amber-600" />
                  <span>Course Specification</span>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold border ${
                    course.status === 'Available'
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      : 'bg-rose-100 text-rose-900 border-rose-300'
                  }`}
                >
                  {course.status === 'Available' ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <Lock className="w-3.5 h-3.5" />
                  )}
                  {course.status}
                </span>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed">{course.description}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
                <div className="bg-white/80 rounded-lg p-2.5 border border-slate-300">
                  <p className="text-slate-500">Credit Hours</p>
                  <p className="font-bold text-slate-950 mt-0.5">{course.credits} Credits</p>
                </div>
                <div className="bg-white/80 rounded-lg p-2.5 border border-slate-300">
                  <p className="text-slate-500">Level / Semester</p>
                  <p className="font-bold text-slate-950 mt-0.5">
                    {course.level} • {course.semester}
                  </p>
                </div>
                <div className="bg-white/80 rounded-lg p-2.5 border border-slate-300">
                  <p className="text-slate-500">Requirement Type</p>
                  <p className="font-bold text-slate-950 mt-0.5">{course.type}</p>
                </div>
                <div className="bg-white/80 rounded-lg p-2.5 border border-slate-300">
                  <p className="text-slate-500">Track</p>
                  <p className="font-bold text-slate-950 mt-0.5">{course.specialization}</p>
                </div>
              </div>
            </section>

            <section className="lg:col-span-5 bg-[#f2efe7] rounded-xl border border-amber-300/90 p-5 shadow-sm flex flex-col justify-between space-y-3">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>Eligibility Assessment &amp; Next Action</span>
                </div>

                <p className="text-xs font-semibold text-slate-900 bg-white/75 rounded-lg p-3 border border-amber-300/80">
                  {course.eligibilityReason}
                </p>

                <div className="text-xs text-slate-700 bg-white/60 rounded-lg p-3 border border-amber-200">
                  <span className="font-bold text-slate-950">Recommended Action: </span>
                  {course.whatToDo}
                </div>

                {course.maxRetakeGrade && (
                  <p className="text-[11px] font-bold text-amber-950 bg-amber-100 border border-amber-300 rounded-lg px-3 py-1.5">
                    Retake Grade Ceiling (BR-9): Maximum possible grade is {course.maxRetakeGrade}.
                  </p>
                )}

                {course.concurrentAllowed && (
                  <p className="text-[11px] font-bold text-indigo-950 bg-indigo-100 border border-indigo-300 rounded-lg px-3 py-1.5">
                    Concurrent Registration Rule (BR-8): Permitted only with explicit advisor
                    approval.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/student/plans/new')}
                  className="flex-1 py-2 px-3 rounded-lg bg-[#0a192f] hover:bg-[#122747] text-amber-300 text-xs font-bold cursor-pointer"
                >
                  Open Plan Generator (B5)
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/assistant')}
                  className="py-2 px-3 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-900 cursor-pointer"
                >
                  Ask AI About {course.code}
                </button>
              </div>
            </section>
          </div>

          {/* Prerequisites & Dependent Courses */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <section className="lg:col-span-6 bg-[#eef2f8] rounded-xl border border-slate-300 p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
                <GitBranch className="w-4 h-4 text-amber-600" />
                <span>Prerequisites Required Before {course.code}</span>
              </div>

              {course.prerequisites.length === 0 ? (
                <p className="text-xs text-slate-500">No prerequisites required for this course.</p>
              ) : (
                <div className="space-y-2.5 text-xs">
                  {course.prerequisites.map((pre) => (
                    <div
                      key={pre.code}
                      onClick={() =>
                        navigate(`/student/courses/${pre.code.toLowerCase().replace(/\s+/g, '-')}`)
                      }
                      className="bg-white/85 rounded-lg border border-slate-300 p-3 flex items-center justify-between hover:bg-white cursor-pointer"
                    >
                      <div>
                        <span className="font-mono font-bold text-slate-950">{pre.code}</span>
                        <span className="font-semibold text-slate-800 ml-2">{pre.title}</span>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded text-[11px] font-semibold border ${
                          pre.studentStatus === 'Passed'
                            ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                            : pre.studentStatus === 'Failed'
                              ? 'bg-rose-100 text-rose-900 border-rose-300'
                              : 'bg-amber-100 text-amber-950 border-amber-300'
                        }`}
                      >
                        {pre.studentStatus}
                        {pre.grade ? ` (${pre.grade})` : ''}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="lg:col-span-6 bg-[#eef2f8] rounded-xl border border-slate-300 p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
                <GitBranch className="w-4 h-4 text-sky-700" />
                <span>Courses Unlocked After Passing {course.code}</span>
              </div>

              {course.dependents.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No downstream courses directly depend on {course.code}.
                </p>
              ) : (
                <div className="space-y-2.5 text-xs">
                  {course.dependents.map((dep) => (
                    <div
                      key={dep.code}
                      onClick={() =>
                        navigate(`/student/courses/${dep.code.toLowerCase().replace(/\s+/g, '-')}`)
                      }
                      className="bg-white/85 rounded-lg border border-slate-300 p-3 flex items-center justify-between hover:bg-white cursor-pointer"
                    >
                      <div>
                        <span className="font-mono font-bold text-slate-950">{dep.code}</span>
                        <span className="font-semibold text-slate-800 ml-2">{dep.title}</span>
                      </div>
                      <span className="text-[11px] font-semibold text-slate-600">{dep.level}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Student Attempt History on This Course */}
          <section className="bg-[#eef2f8] rounded-xl border border-slate-300 p-5 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
              <History className="w-4 h-4 text-amber-600" />
              <span>Your Attempt History for {course.code}</span>
            </div>

            {course.previousAttempts.length === 0 ? (
              <p className="text-xs text-slate-600">
                No prior attempts recorded for {course.code}. First attempt carries full grade
                eligibility (up to A+).
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-300 text-slate-500 font-semibold">
                      <th className="py-2 pr-3">Term</th>
                      <th className="py-2 px-3">Attempt #</th>
                      <th className="py-2 px-3">Grade</th>
                      <th className="py-2 pl-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {course.previousAttempts.map((att) => (
                      <tr key={att.attempt}>
                        <td className="py-2.5 pr-3 font-semibold text-slate-900">{att.term}</td>
                        <td className="py-2.5 px-3">Attempt #{att.attempt}</td>
                        <td className="py-2.5 px-3 font-bold">{att.grade}</td>
                        <td className="py-2.5 pl-3">
                          <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-900 border border-rose-300 text-[11px] font-semibold">
                            {att.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </main>
      </div>

    </div>
  );
}

export default CourseDetailPage;