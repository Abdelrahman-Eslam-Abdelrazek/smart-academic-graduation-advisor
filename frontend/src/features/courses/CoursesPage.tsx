import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Bell, CheckCircle2, Database, Info, Lock, RotateCcw, Search } from 'lucide-react';
import { COURSES_LIST } from './Courses.mock';

export function CoursesPage() {
  const navigate = useNavigate();
  const [availabilityTab, setAvailabilityTab] = useState<
    'All' | 'Available' | 'Unavailable' | 'Retake'
  >('All');
  const [levelFilter, setLevelFilter] = useState<string>('All');
  const [semesterFilter, setSemesterFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [specFilter, setSpecFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = useMemo(() => {
    return COURSES_LIST.filter((course) => {
      if (availabilityTab === 'Available' && course.status !== 'Available') return false;
      if (availabilityTab === 'Unavailable' && course.status !== 'Unavailable') return false;
      if (availabilityTab === 'Retake' && !course.isRetakeCandidate) return false;
      if (levelFilter !== 'All' && course.level !== levelFilter) return false;
      if (semesterFilter !== 'All' && course.semester !== semesterFilter) return false;
      if (typeFilter !== 'All' && course.type !== typeFilter) return false;
      if (specFilter !== 'All' && course.specialization !== specFilter) return false;

      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        course.code.toLowerCase().includes(q) ||
        course.title.toLowerCase().includes(q) ||
        (course.missingItem && course.missingItem.toLowerCase().includes(q)) ||
        (course.reasonLabel && course.reasonLabel.toLowerCase().includes(q))
      );
    });
  }, [availabilityTab, levelFilter, semesterFilter, typeFilter, specFilter, searchQuery]);

  const availableCourses = useMemo(
    () => filteredCourses.filter((c) => c.status === 'Available'),
    [filteredCourses]
  );

  const unavailableCourses = useMemo(
    () => filteredCourses.filter((c) => c.status === 'Unavailable'),
    [filteredCourses]
  );

  const specialCases = useMemo(
    () => COURSES_LIST.filter((c) => c.isRetakeCandidate || c.concurrentNote),
    []
  );

  const openCourseDetail = (code: string) => {
    const slug = code.toLowerCase().replace(/\s+/g, '-');
    navigate(`/student/courses/${slug}`);
  };

  return (
    <div className="min-h-screen bg-[#e4e9f1] text-slate-900">

      {/* Main Content */}
      <div className="min-h-screen flex flex-col min-w-0">
        <header className="sticky top-0 z-10 bg-[#f4f6fa]/95 backdrop-blur-xs border-b border-slate-300/90 px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500 font-medium">Student / Courses (B3)</p>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Courses &amp; Eligibility
            </h1>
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

        <div className="mx-6 mt-4 px-4 py-2.5 rounded-xl bg-amber-100/90 border border-amber-400 text-amber-950 text-xs font-semibold flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-800 shrink-0" />
          <span>
            Advisory only — course registration is not performed here (FR-SPL-13). Click any course
            row to view Course Detail (B4).
          </span>
        </div>

        <main className="p-6 space-y-5 max-w-[1440px] w-full mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-b from-[#edf6f2] to-[#dceee6] rounded-xl border border-emerald-300/90 p-4 shadow-sm">
              <p className="text-xs font-bold text-emerald-950">Available Next Term</p>
              <p className="text-2xl font-extrabold text-slate-950 mt-1">
                {COURSES_LIST.filter((c) => c.status === 'Available').length}
              </p>
              <p className="text-[11px] text-slate-600 mt-0.5">Prerequisites &amp; rules met</p>
            </div>

            <div className="bg-gradient-to-b from-[#f7efef] to-[#f0e1e1] rounded-xl border border-rose-300/90 p-4 shadow-sm">
              <p className="text-xs font-bold text-rose-950">Unavailable Next Term</p>
              <p className="text-2xl font-extrabold text-slate-950 mt-1">
                {COURSES_LIST.filter((c) => c.status === 'Unavailable').length}
              </p>
              <p className="text-[11px] text-slate-600 mt-0.5">Reasons classified (A–F)</p>
            </div>

            <div className="bg-gradient-to-b from-[#fbf3e2] to-[#f3e6ca] rounded-xl border border-amber-400/90 p-4 shadow-sm">
              <p className="text-xs font-bold text-amber-900">Retake Candidates</p>
              <p className="text-2xl font-extrabold text-slate-950 mt-1">
                {COURSES_LIST.filter((c) => c.isRetakeCandidate).length}
              </p>
              <p className="text-[11px] text-slate-600 mt-0.5">Subject to retake grade ceiling</p>
            </div>

            <div className="bg-gradient-to-b from-[#edf3fb] to-[#dfe9f7] rounded-xl border border-sky-300/90 p-4 shadow-sm">
              <p className="text-xs font-bold text-sky-950">GP 95-Hour Rule</p>
              <p className="text-lg font-extrabold text-slate-950 mt-1">98 / 95 Hrs</p>
              <p className="text-[11px] text-emerald-800 font-semibold mt-0.5">
                CS 498 Threshold Met
              </p>
            </div>
          </div>

          <section className="bg-[#eef2f8] rounded-xl border border-slate-300 p-4 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { key: 'All', label: 'All' },
                    { key: 'Available', label: 'Available' },
                    { key: 'Unavailable', label: 'Unavailable' },
                    { key: 'Retake', label: 'Retake Candidates' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setAvailabilityTab(tab.key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      availabilityTab === tab.key
                        ? 'bg-[#0a192f] text-amber-300 border border-[#0a192f]'
                        : 'bg-white/80 text-slate-700 border border-slate-300 hover:bg-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search code, title, or missing item..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <select
                aria-label="Filter by Level"
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 font-semibold text-slate-800"
              >
                <option value="All">Level: All Levels</option>
                <option value="Level 3">Level 3</option>
                <option value="Level 4">Level 4</option>
              </select>

              <select
                aria-label="Filter by Semester"
                value={semesterFilter}
                onChange={(e) => setSemesterFilter(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 font-semibold text-slate-800"
              >
                <option value="All">Semester: All Terms</option>
                <option value="Fall">Fall</option>
                <option value="Spring">Spring</option>
                <option value="Summer">Summer</option>
              </select>

              <select
                aria-label="Filter by Course Type"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 font-semibold text-slate-800"
              >
                <option value="All">Type: Compulsory &amp; Elective</option>
                <option value="Compulsory">Compulsory</option>
                <option value="Elective">Elective</option>
              </select>

              <select
                aria-label="Filter by Specialization"
                value={specFilter}
                onChange={(e) => setSpecFilter(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 font-semibold text-slate-800"
              >
                <option value="All">Specialization: All Tracks</option>
                <option value="AI">AI</option>
                <option value="Backend">Backend</option>
                <option value="IoT">IoT</option>
                <option value="Cyber Security">Cyber Security</option>
                <option value="Network">Network</option>
              </select>
            </div>
          </section>

          <section className="bg-[#eef2f8] rounded-xl border border-slate-300 p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Available Courses</span>
              </div>
              <span className="text-xs text-slate-500">{availableCourses.length} available</span>
            </div>

            {availableCourses.length === 0 ? (
              <p className="text-xs text-slate-500 py-5 text-center">
                No available courses match the selected filters.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-300 text-slate-500 font-semibold">
                      <th className="py-2.5 pr-3">Code</th>
                      <th className="py-2.5 px-3">Course Name</th>
                      <th className="py-2.5 px-3">Credits</th>
                      <th className="py-2.5 px-3">Level / Semester</th>
                      <th className="py-2.5 px-3">Type</th>
                      <th className="py-2.5 pl-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/90">
                    {availableCourses.map((course) => (
                      <tr
                        key={course.code}
                        onClick={() => openCourseDetail(course.code)}
                        className="hover:bg-white/70 transition-colors cursor-pointer"
                      >
                        <td className="py-3 pr-3 font-mono font-bold text-slate-900 whitespace-nowrap">
                          {course.code}
                        </td>
                        <td className="py-3 px-3 font-semibold text-slate-900">
                          {course.title}
                          {course.isRetakeCandidate && (
                            <span className="ml-2 px-2 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-300 text-[10px] font-bold">
                              Retake • Max {course.maxRetakeGrade}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3 font-semibold text-slate-800 whitespace-nowrap">
                          {course.credits} cr
                        </td>
                        <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                          {course.level} • {course.semester}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span className="px-2 py-0.5 rounded bg-white/85 border border-slate-300 text-slate-700 font-medium text-[11px]">
                            {course.type}
                          </span>
                        </td>
                        <td className="py-3 pl-3 text-right whitespace-nowrap">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                            <CheckCircle2 className="w-3 h-3" />
                            Available
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="bg-[#f2efe7] rounded-xl border border-amber-300/90 p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Lock className="w-4 h-4 text-rose-700" />
                <span>Unavailable Courses &amp; Reasons (A–F)</span>
              </div>
              <span className="text-xs text-slate-600">{unavailableCourses.length} courses</span>
            </div>

            {unavailableCourses.length === 0 ? (
              <p className="text-xs text-slate-500 py-5 text-center">
                No unavailable courses match the selected filters.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-amber-300/80 text-slate-600 font-semibold">
                      <th className="py-2.5 pr-3">Code &amp; Course</th>
                      <th className="py-2.5 px-3">Reason</th>
                      <th className="py-2.5 px-3">Missing Item</th>
                      <th className="py-2.5 pl-3">What to Do</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-amber-200/80">
                    {unavailableCourses.map((course) => (
                      <tr
                        key={course.code}
                        onClick={() => openCourseDetail(course.code)}
                        className="hover:bg-white/65 transition-colors cursor-pointer"
                      >
                        <td className="py-3 pr-3 whitespace-nowrap">
                          <span className="font-mono font-bold text-slate-950">{course.code}</span>
                          <p className="font-semibold text-slate-800">{course.title}</p>
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-rose-100 text-rose-900 border border-rose-300">
                            {course.reasonLabel}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-semibold text-slate-900">
                          {course.missingItem}
                        </td>
                        <td className="py-3 pl-3 text-slate-700 font-medium">{course.whatToDo}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className="bg-[#eef2f8] rounded-xl border border-slate-300 p-5 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-3">
              <RotateCcw className="w-4 h-4 text-amber-600" />
              <span>Special Cases: Concurrent Prerequisite &amp; Retake Ceiling (BR-8, BR-9)</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {specialCases.map((item) => (
                <div
                  key={item.code}
                  onClick={() => openCourseDetail(item.code)}
                  className="bg-white/80 rounded-xl border border-slate-300 p-3.5 space-y-1.5 hover:bg-white cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-950">
                      {item.code} — {item.title}
                    </span>
                    {item.maxRetakeGrade && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-100 text-amber-950 border border-amber-300">
                        Max Retake: {item.maxRetakeGrade}
                      </span>
                    )}
                  </div>
                  {item.concurrentNote && (
                    <p className="text-[11px] font-semibold text-indigo-900 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
                      <span>{item.concurrentNote}</span>
                    </p>
                  )}
                  {item.whatToDo && (
                    <p className="text-[11px] text-slate-600">{item.whatToDo}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

    </div>
  );
}

export default CoursesPage;