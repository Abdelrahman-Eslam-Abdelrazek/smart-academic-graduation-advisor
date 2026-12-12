import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Award, Bell, CheckCircle2, Database, Download, History, Hourglass, Search, TrendingUp } from 'lucide-react';
import type { AttemptStatus } from './AcademicRecord.types';
import { ALL_ATTEMPTS, CLASSIFICATION_HISTORY } from './AcademicRecord.mock';

export function AcademicRecordPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [termFilter, setTermFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | AttemptStatus>('All');
  const [exportNotice, setExportNotice] = useState(false);

  const terms = useMemo(() => {
    return ['All', ...Array.from(new Set(ALL_ATTEMPTS.map((a) => a.term)))];
  }, []);

  const filteredAttempts = useMemo(() => {
    return ALL_ATTEMPTS.filter((item) => {
      const matchesTerm = termFilter === 'All' || item.term === termFilter;
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.code.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.letter.toLowerCase().includes(q);
      return matchesTerm && matchesStatus && matchesSearch;
    });
  }, [searchQuery, termFilter, statusFilter]);

  const completedCourses = useMemo(
    () => filteredAttempts.filter((a) => a.status === 'Passed'),
    [filteredAttempts]
  );

  const failedCourses = useMemo(
    () =>
      ALL_ATTEMPTS.filter(
        (a) => (a.status === 'Failed' || a.status === 'Withdrawn-F') && a.countsInCgpa
      ),
    []
  );

  return (
    <div className="min-h-screen bg-[#e4e9f1] text-slate-900">

      {/* Scrollable Main Content */}
      <div className="min-h-screen flex flex-col min-w-0">
        <header className="sticky top-0 z-10 bg-[#f4f6fa]/95 backdrop-blur-xs border-b border-slate-300/90 px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500 font-medium">Student / Academic Record (B2)</p>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Academic Record &amp; Classification History
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/90 border border-emerald-300 text-emerald-900 text-xs font-semibold">
              <Database className="w-3.5 h-3.5 text-emerald-700" />
              <span>Source: Dummy / API / Manual • Last Synced: Today, 10:14 AM</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setExportNotice(true);
                setTimeout(() => setExportNotice(false), 2600);
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0a192f] hover:bg-[#122747] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              <span>Export Record PDF</span>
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
                <p className="text-[11px] text-slate-500">Level 3</p>
              </div>
            </div>
          </div>
        </header>

        {exportNotice && (
          <div className="mx-6 mt-4 px-4 py-2.5 rounded-lg bg-amber-100 border border-amber-400 text-amber-950 text-xs font-semibold flex items-center justify-between">
            <span>Academic transcript and classification history exported.</span>
            <button
              type="button"
              onClick={() => setExportNotice(false)}
              className="underline ml-4 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        <main className="p-6 space-y-5 max-w-[1440px] w-full mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="bg-gradient-to-b from-[#fbf3e2] to-[#f3e6ca] rounded-xl border border-amber-400/90 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                <TrendingUp className="w-4 h-4 text-amber-600" />
                <span>Cumulative GPA</span>
              </div>
              <p className="text-2xl font-extrabold text-slate-950 mt-2">
                3.42 <span className="text-sm font-medium text-slate-500">/ 4.00</span>
              </p>
              <p className="text-xs text-slate-600 mt-1">Only latest attempt counts in CGPA</p>
            </div>

            <div className="bg-gradient-to-b from-[#edf3fb] to-[#dfe9f7] rounded-xl border border-sky-300/90 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-950">
                <Hourglass className="w-4 h-4 text-sky-700" />
                <span>Earned / Attempted Hours</span>
              </div>
              <p className="text-2xl font-extrabold text-slate-950 mt-2">
                98 <span className="text-sm font-medium text-slate-500">/ 104 hrs</span>
              </p>
              <p className="text-xs text-slate-600 mt-1">6 credit hours pending retake</p>
            </div>

            <div className="bg-gradient-to-b from-[#f2effb] to-[#e5dff7] rounded-xl border border-indigo-300/90 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-950">
                <Award className="w-4 h-4 text-indigo-700" />
                <span>Current Classification</span>
              </div>
              <p className="text-xl font-extrabold text-slate-950 mt-2">Category A</p>
              <p className="text-xs text-slate-600 mt-1">Max Load: 21 Credit Hours</p>
            </div>

            <div className="bg-gradient-to-b from-[#edf6f2] to-[#dceee6] rounded-xl border border-emerald-300/90 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-950">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Field Training (TR 1 &amp; TR 2)</span>
              </div>
              <p className="text-base font-extrabold text-slate-950 mt-2">
                TR 1: Pass • TR 2: Fail
              </p>
              <p className="text-xs text-slate-600 mt-1">0 credit hours • Excluded from GPA</p>
            </div>
          </div>

          {/* Section 1: Search & Filters */}
          <section className="bg-[#eef2f8] rounded-xl border border-slate-300 p-4 shadow-sm space-y-3">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    'All',
                    'Passed',
                    'Failed',
                    'Withdrawn-F',
                    'Incomplete',
                    'In progress',
                  ] as const
                ).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      statusFilter === st
                        ? 'bg-[#0a192f] text-amber-300 border border-[#0a192f]'
                        : 'bg-white/80 text-slate-700 border border-slate-300 hover:bg-white'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  aria-label="Filter by term"
                  value={termFilter}
                  onChange={(e) => setTermFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:border-amber-500"
                >
                  {terms.map((t) => (
                    <option key={t} value={t}>
                      {t === 'All' ? 'All Terms' : t}
                    </option>
                  ))}
                </select>

                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search course code or title..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Completed Courses Table */}
          <section className="bg-[#eef2f8] rounded-xl border border-slate-300 p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Completed Courses (Counts in CGPA)</span>
              </div>
              <span className="text-xs text-slate-500">
                Showing {completedCourses.length} passed courses
              </span>
            </div>

            {completedCourses.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">
                No completed courses match the current filter criteria.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-300 text-slate-500 font-semibold">
                      <th className="py-2.5 pr-3">Code</th>
                      <th className="py-2.5 px-3">Title</th>
                      <th className="py-2.5 px-3">Credits</th>
                      <th className="py-2.5 px-3">Term</th>
                      <th className="py-2.5 px-3">Percentage</th>
                      <th className="py-2.5 px-3">Letter</th>
                      <th className="py-2.5 px-3">Grade Points</th>
                      <th className="py-2.5 px-3">CGPA</th>
                      <th className="py-2.5 pl-3 text-right">Data Source</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/90">
                    {completedCourses.map((course) => (
                      <tr key={course.id} className="hover:bg-white/60 transition-colors">
                        <td className="py-3 pr-3 font-mono font-bold text-slate-900 whitespace-nowrap">
                          {course.code}
                        </td>
                        <td className="py-3 px-3 font-semibold text-slate-900">{course.title}</td>
                        <td className="py-3 px-3 text-slate-700 whitespace-nowrap">
                          {course.credits} cr
                        </td>
                        <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                          {course.term}
                        </td>
                        <td className="py-3 px-3 font-semibold text-slate-800 whitespace-nowrap">
                          {course.percentage !== null ? `${course.percentage}%` : '—'}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span className="px-2.5 py-0.5 rounded-md font-bold text-[11px] bg-amber-100 text-amber-950 border border-amber-300">
                            {course.letter}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-mono font-semibold text-slate-800 whitespace-nowrap">
                          {course.gradePoints !== null ? course.gradePoints.toFixed(2) : '—'}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                            Counts in CGPA (Attempt #{course.attemptNumber})
                          </span>
                        </td>
                        <td className="py-3 pl-3 text-right whitespace-nowrap">
                          <span className="px-2 py-0.5 rounded bg-white border border-slate-300 text-slate-700 font-semibold text-[11px]">
                            {course.dataSource}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Section 3 & Section 5: Failed Courses + TR 1 & TR 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <section className="lg:col-span-8 bg-[#f7efef] rounded-xl border border-rose-300 p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold text-rose-950 mb-3">
                <AlertCircle className="w-4 h-4 text-rose-700" />
                <span>Failed &amp; Unpassed Courses (Retake Ceiling Rules)</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-rose-200 text-slate-600 font-semibold">
                      <th className="py-2 pr-3">Code</th>
                      <th className="py-2 px-3">Title</th>
                      <th className="py-2 px-3">Status</th>
                      <th className="py-2 px-3">Attempt #</th>
                      <th className="py-2 px-3">Max Retake Grade</th>
                      <th className="py-2 pl-3 text-right">Source</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rose-200/70">
                    {failedCourses.map((course) => (
                      <tr key={course.id} className="hover:bg-white/60">
                        <td className="py-2.5 pr-3 font-mono font-bold text-slate-900">
                          {course.code}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">{course.title}</td>
                        <td className="py-2.5 px-3">
                          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-rose-100 text-rose-900 border border-rose-300">
                            {course.status} ({course.letter})
                          </span>
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-slate-800">
                          Attempt #{course.attemptNumber}
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-100 text-amber-950 border border-amber-300">
                            Max: {course.maxRetakeGrade ?? 'B+'}
                          </span>
                        </td>
                        <td className="py-2.5 pl-3 text-right">
                          <span className="px-2 py-0.5 rounded bg-white border border-slate-300 text-slate-700 font-semibold text-[11px]">
                            {course.dataSource}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="lg:col-span-4 bg-[#eef2f8] rounded-xl border border-slate-300 p-5 shadow-sm flex flex-col justify-between space-y-3">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Award className="w-4 h-4 text-amber-600" />
                  <span>Field Training (TR 1 &amp; TR 2)</span>
                </div>

                <div className="rounded-lg bg-white/80 border border-slate-300 p-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-900">TR 1 — Field Training I</p>
                    <p className="text-[11px] text-slate-500">Summer 2025 • Source: Dummy</p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                    Pass
                  </span>
                </div>

                <div className="rounded-lg bg-white/80 border border-slate-300 p-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-900">TR 2 — Field Training II</p>
                    <p className="text-[11px] text-slate-500">Spring 2026 • Source: Manual</p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-rose-100 text-rose-900 border border-rose-300">
                    Fail
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-slate-600 pt-2 border-t border-slate-300/80">
                Regulation Note: TR 1 and TR 2 carry <strong>0 credit hours</strong> and are{' '}
                <strong>not included in GPA/CGPA calculations</strong>.
              </p>
            </section>
          </div>

          {/* Section 4: Full Attempts History */}
          <section className="bg-[#eef2f8] rounded-xl border border-slate-300 p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <History className="w-4 h-4 text-amber-600" />
                <span>All Course Attempts History (Including Superseded Attempts • BR-7)</span>
              </div>
              <span className="text-xs text-slate-500">
                {filteredAttempts.length} total attempt records
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-500 font-semibold">
                    <th className="py-2.5 pr-3">Code</th>
                    <th className="py-2.5 px-3">Course Title</th>
                    <th className="py-2.5 px-3">Term</th>
                    <th className="py-2.5 px-3">Attempt</th>
                    <th className="py-2.5 px-3">Grade</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">CGPA Status</th>
                    <th className="py-2.5 pl-3 text-right">Data Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/90">
                  {filteredAttempts.map((item) => {
                    const isSuperseded = Boolean(item.supersededByTerm);
                    return (
                      <tr
                        key={item.id}
                        className={isSuperseded ? 'bg-slate-200/55 text-slate-600' : 'hover:bg-white/60'}
                      >
                        <td className="py-2.5 pr-3 font-mono font-bold text-slate-900 whitespace-nowrap">
                          {item.code}
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">{item.title}</td>
                        <td className="py-2.5 px-3 whitespace-nowrap">{item.term}</td>
                        <td className="py-2.5 px-3 whitespace-nowrap">#{item.attemptNumber}</td>
                        <td className="py-2.5 px-3 font-bold whitespace-nowrap">
                          {item.letter}
                          {item.percentage !== null ? ` (${item.percentage}%)` : ''}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${
                              item.status === 'Passed'
                                ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                                : item.status === 'In progress' || item.status === 'Incomplete'
                                  ? 'bg-sky-100 text-sky-900 border-sky-300'
                                  : 'bg-rose-100 text-rose-900 border-rose-300'
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {isSuperseded ? (
                            <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-100 text-amber-950 border border-amber-300">
                              Superseded by {item.supersededByTerm}
                            </span>
                          ) : item.countsInCgpa ? (
                            <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                              Active in CGPA
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-200 text-slate-700 border border-slate-300">
                              Excluded (Pending)
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 pl-3 text-right whitespace-nowrap">
                          <span className="px-2 py-0.5 rounded bg-white border border-slate-300 text-slate-700 font-semibold text-[11px]">
                            {item.dataSource}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 6: Classification History Table */}
          <section className="bg-[#f2efe7] rounded-xl border border-amber-300/90 p-5 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
              <Award className="w-4 h-4 text-amber-600" />
              <span>Academic Classification History (Category A–D)</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-amber-300/80 text-slate-600 font-semibold">
                    <th className="py-2.5 pr-3">Date</th>
                    <th className="py-2.5 px-3">Term</th>
                    <th className="py-2.5 px-3">CGPA</th>
                    <th className="py-2.5 px-3">Previous Category</th>
                    <th className="py-2.5 px-3">New Category</th>
                    <th className="py-2.5 px-3">Regulation Rule</th>
                    <th className="py-2.5 pl-3 text-right">Data Source</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-200/70">
                  {CLASSIFICATION_HISTORY.map((row) => (
                    <tr key={row.date} className="hover:bg-white/60">
                      <td className="py-2.5 pr-3 font-mono text-slate-800 whitespace-nowrap">
                        {row.date}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-slate-900 whitespace-nowrap">
                        {row.term}
                      </td>
                      <td className="py-2.5 px-3 font-extrabold text-slate-950 whitespace-nowrap">
                        {row.cgpa.toFixed(2)}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">
                        {row.previousCategory}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                          {row.newCategory}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-slate-700">{row.reason}</td>
                      <td className="py-2.5 pl-3 text-right whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded bg-white border border-slate-300 text-slate-700 font-semibold text-[11px]">
                          {row.dataSource}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>

    </div>
  );
}

export default AcademicRecordPage;