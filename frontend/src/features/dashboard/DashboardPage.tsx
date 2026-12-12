import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Award, Bell, BookOpen, Calendar, CheckCircle2, Download, GraduationCap, Hourglass, RefreshCw, Scale, TrendingUp } from 'lucide-react';
import type { StudentScenario } from './Dashboard.types';
import { REGULAR_NEXT_COURSES, NEW_STUDENT_LEVEL1_COURSES } from './Dashboard.mock';

export function DashboardPage() {
  const navigate = useNavigate();
  const [scenario, setScenario] = useState<StudentScenario>('regular');
  const [hasActivePlan, setHasActivePlan] = useState(true);
  const [exportNotice, setExportNotice] = useState(false);

  const isNewStudent = scenario === 'new_student';
  const isProbationWarn = scenario === 'probation_sync_warn';

  const cgpa = isNewStudent ? null : isProbationWarn ? 1.88 : 3.42;
  const category = isNewStudent ? null : isProbationWarn ? 'Category D' : 'Category A';
  const maxLoad = isNewStudent ? 19 : isProbationWarn ? 12 : 21;
  const earnedHours = isNewStudent ? 0 : isProbationWarn ? 54 : 98;
  const attemptedHours = isNewStudent ? 0 : isProbationWarn ? 66 : 104;
  const levelLabel = isNewStudent
    ? 'Level 1 (Freshman)'
    : isProbationWarn
      ? 'Level 2 (Sophomore)'
      : 'Level 3 (Junior)';
  const compulsoryEarned = isNewStudent ? 0 : isProbationWarn ? 45 : 78;
  const electiveEarned = isNewStudent ? 0 : isProbationWarn ? 9 : 20;
  const remainingHours = 136 - earnedHours;
  const completionPct = Math.round((earnedHours / 136) * 100);
  const consecutiveWarnings = isProbationWarn ? 3 : 0;
  const nonConsecutiveWarnings = isProbationWarn ? 4 : 0;

  const nextCourses = isNewStudent ? NEW_STUDENT_LEVEL1_COURSES : REGULAR_NEXT_COURSES;

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (completionPct / 100) * circumference;

  const handleExportPdf = () => {
    setExportNotice(true);
    setTimeout(() => setExportNotice(false), 2600);
  };

  return (
    <div className="min-h-screen bg-[#e4e9f1] text-slate-900">

      {/* Scrollable Main Content */}
      <div className="min-h-screen flex flex-col min-w-0">
        {/* Top Bar & Data Freshness Strip (Section 1) */}
        <header className="sticky top-0 z-10 bg-[#f4f6fa]/95 backdrop-blur-xs border-b border-slate-300/90 px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500 font-medium">Student / Dashboard (B1)</p>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Student Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isProbationWarn ? (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-400 text-amber-950 text-xs font-semibold">
                <RefreshCw className="w-3.5 h-3.5 text-amber-700" />
                <span>Sync Failed • Using Last Successful Snapshot (Dummy • Yesterday, 09:00 PM)</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/90 border border-emerald-300 text-emerald-900 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                <span>Source: Dummy Provider • Last Synced: Today, 10:14 AM (Success)</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleExportPdf}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0a192f] hover:bg-[#122747] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              <span>Export PDF</span>
            </button>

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
                <p className="text-[11px] text-slate-500">Code: 20240418</p>
              </div>
            </div>
          </div>
        </header>

        {/* SRS State Switcher (for testing all B1 states from Guide) */}
        <div className="mx-6 mt-4 px-4 py-2.5 rounded-xl bg-[#eef2f8] border border-slate-300 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="font-bold text-slate-700">
            SRS State Preview (B1 Rules):
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setScenario('regular')}
              className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
                scenario === 'regular'
                  ? 'bg-[#0a192f] text-amber-300'
                  : 'bg-white border border-slate-300 text-slate-700'
              }`}
            >
              Regular (Category A)
            </button>
            <button
              type="button"
              onClick={() => setScenario('new_student')}
              className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
                scenario === 'new_student'
                  ? 'bg-[#0a192f] text-amber-300'
                  : 'bg-white border border-slate-300 text-slate-700'
              }`}
            >
              New Student (No CGPA)
            </button>
            <button
              type="button"
              onClick={() => setScenario('probation_sync_warn')}
              className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
                scenario === 'probation_sync_warn'
                  ? 'bg-[#0a192f] text-amber-300'
                  : 'bg-white border border-slate-300 text-slate-700'
              }`}
            >
              Probation &amp; Sync Warning
            </button>
            <button
              type="button"
              onClick={() => setHasActivePlan((prev) => !prev)}
              className="px-3 py-1 rounded-lg font-semibold bg-amber-100 border border-amber-300 text-amber-950 cursor-pointer"
            >
              Plan: {hasActivePlan ? 'Active' : 'None (Show Generate)'}
            </button>
          </div>
        </div>

        {/* Outdated Data Banner when Sync Fails (Section 1 & A8) */}
        {isProbationWarn && (
          <div className="mx-6 mt-3 px-4 py-2.5 rounded-xl bg-amber-100 border border-amber-400 text-amber-950 text-xs font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
            <span>
              University data synchronization failed. Calculations below are based on the last
              successful snapshot (Yesterday, 09:00 PM).
            </span>
          </div>
        )}

        {exportNotice && (
          <div className="mx-6 mt-3 px-4 py-2.5 rounded-lg bg-emerald-100 border border-emerald-400 text-emerald-950 text-xs font-semibold flex items-center justify-between">
            <span>Dashboard summary &amp; active plan exported to PDF (FR-OUT-01).</span>
            <button
              type="button"
              onClick={() => setExportNotice(false)}
              className="font-bold underline ml-4 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        <main className="p-6 space-y-5 max-w-[1440px] w-full mx-auto">
          {/* Section 2: Academic Summary Cards (CGPA, Earned, Attempted, Level, Category, Max Load) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
            {/* Cumulative GPA & Category */}
            <div className="bg-gradient-to-b from-[#fbf3e2] to-[#f3e6ca] rounded-xl border border-amber-400/90 p-4 shadow-sm flex flex-col justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                <TrendingUp className="w-4 h-4 text-amber-600" />
                <span>Cumulative GPA</span>
              </div>
              {isNewStudent ? (
                <div className="my-2">
                  <p className="text-base font-extrabold text-slate-950">No CGPA Yet</p>
                  <p className="text-[11px] text-slate-700 mt-1">
                    Classification is assigned after first semester results.
                  </p>
                </div>
              ) : (
                <div className="my-2">
                  <p className="text-2xl font-extrabold text-slate-950">
                    {cgpa?.toFixed(2)}{' '}
                    <span className="text-sm font-medium text-slate-500">/ 4.00</span>
                  </p>
                  <p className="text-xs font-semibold text-slate-700 mt-0.5">
                    {category} • Max {maxLoad} hrs
                  </p>
                </div>
              )}
              <div>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                    isNewStudent
                      ? 'bg-sky-100 text-sky-900 border-sky-300'
                      : isProbationWarn
                        ? 'bg-rose-100 text-rose-900 border-rose-300'
                        : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  }`}
                >
                  {isNewStudent
                    ? 'New Student (Unclassified)'
                    : isProbationWarn
                      ? 'Academic Probation (< 2.00)'
                      : 'Good Standing'}
                </span>
              </div>
            </div>

            {/* Earned Hours */}
            <div className="bg-gradient-to-b from-[#edf3fb] to-[#dfe9f7] rounded-xl border border-sky-300/90 p-4 shadow-sm flex flex-col justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-950">
                <Hourglass className="w-4 h-4 text-sky-700" />
                <span>Earned Hours</span>
              </div>
              <div className="my-2">
                <p className="text-2xl font-extrabold text-slate-950">
                  {earnedHours} <span className="text-sm font-medium text-slate-500">/ 136</span>
                </p>
                <p className="text-xs font-semibold text-slate-700 mt-1">
                  {((earnedHours / 136) * 100).toFixed(1)}% Completed
                </p>
                <div className="w-full h-2 bg-slate-200/90 rounded-full overflow-hidden mt-1.5">
                  <div
                    className="h-full bg-[#0a192f] rounded-full"
                    style={{ width: `${(earnedHours / 136) * 100}%` }}
                  />
                </div>
              </div>
              <p className="text-[11px] text-slate-600">{remainingHours} hrs remaining</p>
            </div>

            {/* Attempted Hours */}
            <div className="bg-gradient-to-b from-[#f2effb] to-[#e5dff7] rounded-xl border border-indigo-300/90 p-4 shadow-sm flex flex-col justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-950">
                <Calendar className="w-4 h-4 text-indigo-700" />
                <span>Attempted Hours</span>
              </div>
              <div className="my-2">
                <p className="text-2xl font-extrabold text-slate-950">{attemptedHours} hrs</p>
              </div>
              <p className="text-xs text-slate-600">
                {attemptedHours - earnedHours} Credit Hours Retaken / Unpassed
              </p>
            </div>

            {/* Academic Level */}
            <div className="bg-gradient-to-b from-[#edf6f2] to-[#dceee6] rounded-xl border border-emerald-300/90 p-4 shadow-sm flex flex-col justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-950">
                <GraduationCap className="w-4 h-4 text-emerald-700" />
                <span>Academic Level</span>
              </div>
              <div className="my-2">
                <p className="text-lg font-extrabold text-slate-950">{levelLabel}</p>
              </div>
              <p className="text-xs text-slate-600">
                {isNewStudent ? 'Joined: Fall 2026' : 'Joined: Fall 2024'}
              </p>
            </div>

            {/* Max Semester Load */}
            <div className="bg-gradient-to-b from-[#f8efe9] to-[#efe1d6] rounded-xl border border-orange-300/90 p-4 shadow-sm flex flex-col justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-orange-950">
                <Scale className="w-4 h-4 text-orange-700" />
                <span>Max Semester Load</span>
              </div>
              <div className="my-2">
                <p className="text-xl font-extrabold text-slate-950">{maxLoad} Credit Hours</p>
              </div>
              <p className="text-xs text-slate-600">
                {isNewStudent
                  ? 'Freshman Term 1 fixed load (19 hrs)'
                  : `Based on ${category} regulation rules`}
              </p>
            </div>
          </div>

          {/* Section 3 & Section 6: Remaining Degree Requirements + Graduation Project Status */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Section 3: Remaining Requirements (112 Compulsory + 24 Elective + TR 1 & TR 2 = 136) */}
            <section className="lg:col-span-6 bg-[#eef2f8] rounded-xl border border-slate-300 p-5 shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <TrendingUp className="w-4 h-4 text-amber-600" />
                  <span>Remaining Degree Requirements (136 Credit Hours)</span>
                </div>
                <span className="text-[11px] font-semibold text-slate-600">
                  {remainingHours} of 136 hrs left
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 124 124">
                    <circle
                      cx="62"
                      cy="62"
                      r={radius}
                      fill="none"
                      stroke="#cbd5e1"
                      strokeWidth="10"
                    />
                    <circle
                      cx="62"
                      cy="62"
                      r={radius}
                      fill="none"
                      stroke="#0a192f"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-xl font-extrabold text-slate-900 leading-none">
                      {completionPct}%
                    </span>
                    <span className="text-[11px] font-medium text-slate-600 mt-1">
                      Completed
                    </span>
                    <span className="text-[10px] text-slate-500">{earnedHours} / 136 Hrs</span>
                  </div>
                </div>

                <div className="flex-1 w-full space-y-3.5">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-slate-800">
                        Compulsory: {compulsoryEarned} / 112 Hrs ({112 - compulsoryEarned} remaining)
                      </span>
                      <span className="font-semibold text-slate-700">
                        {((compulsoryEarned / 112) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0a192f] rounded-full"
                        style={{ width: `${(compulsoryEarned / 112) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold text-slate-800">
                        Elective: {electiveEarned} / 24 Hrs ({24 - electiveEarned} remaining)
                      </span>
                      <span className="font-semibold text-slate-700">
                        {((electiveEarned / 24) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0a192f] rounded-full"
                        style={{ width: `${(electiveEarned / 24) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${
                        isNewStudent
                          ? 'bg-slate-200 text-slate-700 border-slate-300'
                          : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      }`}
                    >
                      TR 1: {isNewStudent ? 'Not Taken' : 'Pass'}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${
                        isNewStudent || isProbationWarn
                          ? 'bg-slate-200 text-slate-700 border-slate-300'
                          : 'bg-amber-100 text-amber-900 border-amber-300'
                      }`}
                    >
                      TR 2: {isNewStudent || isProbationWarn ? 'Not Taken' : 'Fail / Pending Retake'}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-600 mt-4 pt-3 border-t border-slate-300/80">
                Graduation Project Eligibility (CS 498): ≥ 95 Earned Hours{' '}
                {earnedHours >= 95 ? (
                  <span className="text-emerald-800 font-semibold">(Achieved • {earnedHours} hrs)</span>
                ) : (
                  <span className="text-amber-900 font-semibold">
                    (Not Achieved • {95 - earnedHours} hrs needed)
                  </span>
                )}
              </p>
            </section>

            {/* Section 6: Graduation Project Status (CS 498 / CS 499 + Link to C7) */}
            <section className="lg:col-span-6 bg-[#f2efe7] rounded-xl border border-amber-300/90 p-5 shadow-sm flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Award className="w-4 h-4 text-amber-600" />
                    <span>Graduation Project Status (CS 498 / CS 499)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/project')}
                    className="text-xs font-bold text-amber-900 hover:underline cursor-pointer"
                  >
                    Project Workspace (C7) →
                  </button>
                </div>

                {earnedHours >= 95 ? (
                  <>
                    <div>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                        Proposal Approved • Project Code: GP-2026-084
                      </span>
                    </div>

                    <h2 className="text-base font-bold text-slate-950">
                      Smart Academic and Graduation Project Advisor
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
                      <div className="bg-white/65 rounded-lg p-2.5 border border-amber-200/80">
                        <p className="text-slate-500">Supervisor</p>
                        <p className="font-semibold text-slate-900 mt-0.5">Dr. Ahmed Abdel-Rahman</p>
                      </div>
                      <div className="bg-white/65 rounded-lg p-2.5 border border-amber-200/80">
                        <p className="text-slate-500">Team Eligibility</p>
                        <p className="font-semibold text-slate-900 mt-0.5">
                          4 Members (All ≥ 95 hrs)
                        </p>
                      </div>
                      <div className="bg-white/65 rounded-lg p-2.5 border border-amber-200/80">
                        <p className="text-slate-500">CS 498 / CS 499</p>
                        <p className="font-semibold text-slate-900 mt-0.5">
                          CS 498 Eligible • CS 499 Locked
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="rounded-lg bg-white/70 border border-amber-300/80 p-3.5 space-y-1.5">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-amber-100 text-amber-950 border border-amber-300">
                      Not Eligible for GP Proposal Yet
                    </span>
                    <p className="text-xs font-bold text-slate-900">
                      CS 498 &amp; CS 499 Status: Locked (Requires ≥ 95 Earned Credit Hours)
                    </p>
                    <p className="text-[11px] text-slate-600">
                      You can form or join a team in My Team (C1), but proposal submission remains
                      locked until all members reach 95 earned hours.
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-amber-300/70 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className="text-slate-900">Team</span>
                  <span className="text-slate-400">→</span>
                  <span className="text-slate-900">Supervision</span>
                  <span className="text-slate-400">→</span>
                  <span className="text-slate-900">Approvals</span>
                  <span className="text-slate-400">→</span>
                  <span className="px-2.5 py-0.5 rounded-md bg-amber-200/80 text-amber-950 border border-amber-400">
                    {earnedHours >= 95 ? 'Ongoing' : 'Pending 95 hrs'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/project/team')}
                  className="text-[11px] font-semibold text-slate-700 hover:text-slate-950 underline cursor-pointer"
                >
                  Manage Team (C1)
                </button>
              </div>
            </section>
          </div>

          {/* Section 5 + Section 7 + Section 4 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Section 5: Courses Next Term (Available & Unavailable with brief reason + link to B3) */}
            <section className="lg:col-span-5 bg-[#e9eef6] rounded-xl border border-slate-300 p-5 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <BookOpen className="w-4 h-4 text-amber-600" />
                    <span>
                      {isNewStudent
                        ? 'Level 1 Term 1 Compulsory Courses (19 Hrs)'
                        : 'Courses Next Term (Available & Unavailable)'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/student/courses')}
                    className="text-xs font-bold text-amber-900 hover:underline cursor-pointer"
                  >
                    All Courses (B3) →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-300 text-slate-500 font-semibold">
                        <th className="py-2 pr-2">Course</th>
                        <th className="py-2 px-2">Reason</th>
                        <th className="py-2 pl-2 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/90">
                      {nextCourses.map((row) => (
                        <tr key={row.code} className="hover:bg-white/50 transition-colors">
                          <td className="py-2.5 pr-2 font-semibold text-slate-900">
                            {row.code} - {row.title}{' '}
                            <span className="text-slate-500 font-normal">({row.credits} cr)</span>
                          </td>
                          <td className="py-2.5 px-2 text-slate-600 text-[11px]">{row.reason}</td>
                          <td className="py-2.5 pl-2 text-right whitespace-nowrap">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border ${
                                row.availability === 'Available'
                                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                                  : 'bg-rose-100 text-rose-800 border-rose-300'
                              }`}
                            >
                              {row.availability}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* Section 7: Current Study Plan (Active Plan summary + link to B6 OR Generate button to B5) */}
            <section className="lg:col-span-4 bg-[#eef1f6] rounded-xl border border-slate-300 p-5 shadow-sm flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Calendar className="w-4 h-4 text-amber-600" />
                  <span>Current Study Plan</span>
                </div>

                {hasActivePlan ? (
                  <>
                    <div className="rounded-lg bg-amber-100/80 border border-amber-300 p-3">
                      <p className="text-xs font-bold text-slate-950">
                        4-Year Academic Plan (Active • Recommendation)
                      </p>
                      <p className="text-[11px] text-slate-600 mt-0.5">
                        Target Graduation: Spring 2028
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
                      <div className="bg-white/60 rounded-lg p-2.5 border border-slate-200">
                        <p className="text-slate-500">Current Semester</p>
                        <p className="font-bold text-slate-950 mt-0.5">Spring 2026</p>
                      </div>
                      <div className="bg-white/60 rounded-lg p-2.5 border border-slate-200">
                        <p className="text-slate-500">Next Term Plan</p>
                        <p className="font-bold text-slate-950 mt-0.5">Fall 2026 (15 hrs)</p>
                      </div>
                    </div>

                    <div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                        <CheckCircle2 className="w-3 h-3" />
                        Feasible • No Prerequisites Pending
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="rounded-lg bg-white/75 border border-slate-300 p-3.5 space-y-2">
                    <p className="text-xs font-bold text-slate-900">No Active Study Plan Set</p>
                    <p className="text-[11px] text-slate-600">
                      Generate a personalized multi-semester plan using the Rules Engine based on
                      your category and specialization interests.
                    </p>
                  </div>
                )}
              </div>

              {hasActivePlan ? (
                <button
                  type="button"
                  onClick={() => navigate('/student/plans')}
                  className="mt-4 w-full py-2 px-4 rounded-lg bg-white/80 border border-slate-300 hover:bg-white text-xs font-bold text-slate-900 transition-colors cursor-pointer"
                >
                  Compare &amp; View Plans (B6) →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate('/student/plans/new')}
                  className="mt-4 w-full py-2 px-4 rounded-lg bg-[#0a192f] hover:bg-[#122747] text-amber-300 text-xs font-bold transition-colors cursor-pointer"
                >
                  Generate Study Plan (B5) →
                </button>
              )}
            </section>

            {/* Section 4: Academic Warnings & Dismissal Rules (CGPA < 2.00, 4 consecutive / 6 non-consecutive, Final grace) */}
            <section className="lg:col-span-3 bg-[#e9efe9] rounded-xl border border-slate-300 p-5 shadow-sm flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
                  <Bell className="w-4 h-4 text-amber-600" />
                  <span>Academic Warnings</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-slate-300/80">
                  <div>
                    <p className="text-xl font-extrabold text-slate-950">
                      {consecutiveWarnings} / 4
                    </p>
                    <p className="text-[11px] text-slate-500">Consecutive Warnings</p>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${
                      isProbationWarn
                        ? 'bg-rose-100 text-rose-900 border-rose-300'
                        : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    }`}
                  >
                    {isProbationWarn ? 'Probation Alert' : 'Clean Record'}
                  </span>
                </div>

                <div className="mt-3 space-y-2 text-[11px]">
                  <div className="flex justify-between text-slate-700">
                    <span>Non-consecutive warnings:</span>
                    <span className="font-bold text-slate-950">{nonConsecutiveWarnings} / 6</span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>Dismissal threshold:</span>
                    <span className="font-semibold text-slate-900">4 consec. or 6 total</span>
                  </div>
                  <div className="flex justify-between text-slate-700">
                    <span>Final Grace Eligibility:</span>
                    <span className="font-bold text-emerald-800">
                      {isProbationWarn ? 'Eligible if ≥ 95 hrs' : 'Not Needed'}
                    </span>
                  </div>
                </div>
              </div>

              <div
                className={`rounded-lg border px-3 py-2 text-[11px] font-semibold ${
                  isProbationWarn
                    ? 'bg-rose-100/90 border-rose-300 text-rose-950'
                    : 'bg-emerald-100/85 border-emerald-300 text-emerald-950'
                }`}
              >
                {isProbationWarn
                  ? 'Warning active (CGPA < 2.00). One more consecutive warning triggers dismissal review.'
                  : 'Good Academic Standing: CGPA is above the 2.00 warning threshold.'}
              </div>
            </section>
          </div>
        </main>
      </div>

    </div>
  );
}

export default DashboardPage;