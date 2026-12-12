import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, AlertTriangle, Award, Bell, CheckCircle2, Database, Info, Plus, RotateCcw, Trash2, TrendingUp } from 'lucide-react';
import type { LetterGrade, SimulatedCourse } from './Simulation.types';
import { GRADE_POINTS, ALL_GRADES, DEFAULT_SIM_COURSES } from './Simulation.mock';

export function SimulationPage() {
  const navigate = useNavigate();

  // Baseline student standing from Academic Record (B2)
  const baselineCgpa = 3.42;
  const baselineGpaCredits = 104;
  const baselineEarnedCredits = 98;
  const baselineQualityPoints = baselineCgpa * baselineGpaCredits;

  const [courses, setCourses] = useState<SimulatedCourse[]>(DEFAULT_SIM_COURSES);
  const [newCode, setNewCode] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newCredits, setNewCredits] = useState(3);
  const [newGrade, setNewGrade] = useState<LetterGrade>('B+');

  const simulationResult = useMemo(() => {
    let termCredits = 0;
    let termQualityPoints = 0;
    let netAdditionalGpaCredits = 0;
    let netAdditionalQualityPoints = 0;
    let newlyEarnedCredits = 0;

    courses.forEach((course) => {
      const rawPoints = GRADE_POINTS[course.expectedGrade];
      const capPoints =
        course.isRetake && course.maxRetakeGrade
          ? GRADE_POINTS[course.maxRetakeGrade]
          : 4.0;
      const effectivePoints = Math.min(rawPoints, capPoints);

      termCredits += course.credits;
      termQualityPoints += effectivePoints * course.credits;

      if (course.isRetake) {
        const oldPts = course.previousPoints ?? 0;
        netAdditionalQualityPoints += (effectivePoints - oldPts) * course.credits;
        if (effectivePoints > 0 && oldPts === 0) {
          newlyEarnedCredits += course.credits;
        }
      } else {
        netAdditionalGpaCredits += course.credits;
        netAdditionalQualityPoints += effectivePoints * course.credits;
        if (effectivePoints > 0) {
          newlyEarnedCredits += course.credits;
        }
      }
    });

    const termGpa = termCredits > 0 ? termQualityPoints / termCredits : 0;
    const totalGpaCredits = baselineGpaCredits + netAdditionalGpaCredits;
    const totalQualityPoints = baselineQualityPoints + netAdditionalQualityPoints;
    const projectedCgpa = totalGpaCredits > 0 ? totalQualityPoints / totalGpaCredits : baselineCgpa;
    const projectedEarned = baselineEarnedCredits + newlyEarnedCredits;

    let projectedCategory = 'Category A';
    let projectedMaxLoad = 21;
    if (projectedCgpa >= 3.0) {
      projectedCategory = 'Category A';
      projectedMaxLoad = 21;
    } else if (projectedCgpa >= 2.0) {
      projectedCategory = 'Category B';
      projectedMaxLoad = 18;
    } else if (projectedCgpa >= 1.5) {
      projectedCategory = 'Category C';
      projectedMaxLoad = 15;
    } else {
      projectedCategory = 'Category D';
      projectedMaxLoad = 12;
    }

    return {
      termCredits,
      termGpa,
      projectedCgpa,
      cgpaDelta: projectedCgpa - baselineCgpa,
      projectedEarned,
      projectedCategory,
      projectedMaxLoad,
      isProbation: projectedCgpa < 2.0,
    };
  }, [courses, baselineCgpa, baselineGpaCredits, baselineEarnedCredits, baselineQualityPoints]);

  const handleGradeChange = (id: string, grade: LetterGrade) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, expectedGrade: grade } : c))
    );
  };

  const handleRemoveCourse = (id: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim() || !newTitle.trim()) return;
    setCourses((prev) => [
      ...prev,
      {
        id: `sim-${Date.now()}`,
        code: newCode.trim().toUpperCase(),
        title: newTitle.trim(),
        credits: newCredits,
        expectedGrade: newGrade,
        isRetake: false,
      },
    ]);
    setNewCode('');
    setNewTitle('');
  };

  return (
    <div className="min-h-screen bg-[#e4e9f1] text-slate-900">

      {/* Main Content */}
      <div className="min-h-screen flex flex-col min-w-0">
        <header className="sticky top-0 z-10 bg-[#f4f6fa]/95 backdrop-blur-xs border-b border-slate-300/90 px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500 font-medium">Student / Simulation (B7)</p>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              GPA &amp; Academic Standing Simulator
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/90 border border-emerald-300 text-emerald-900 text-xs font-semibold">
              <Database className="w-3.5 h-3.5 text-emerald-700" />
              <span>Baseline CGPA: 3.42 • 98 Earned Hrs</span>
            </div>

            <button
              type="button"
              onClick={() => setCourses(DEFAULT_SIM_COURSES)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-600" />
              <span>Reset Scenario</span>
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
                <p className="text-[11px] text-slate-500">What-If Sandbox</p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-6 mt-4 px-4 py-2.5 rounded-xl bg-amber-100/90 border border-amber-400 text-amber-950 text-xs font-semibold flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-800 shrink-0" />
          <span>
            What-If Sandbox: Changes here do not alter your official transcript. Retake grade
            ceilings (BR-9) and latest-attempt replacement rules (BR-7) are automatically enforced.
          </span>
        </div>

        <main className="p-6 space-y-5 max-w-[1440px] w-full mx-auto">
          {/* Projected KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="bg-gradient-to-b from-[#fbf3e2] to-[#f3e6ca] rounded-xl border border-amber-400/90 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                <TrendingUp className="w-4 h-4 text-amber-600" />
                <span>Projected Cumulative GPA</span>
              </div>
              <p className="text-2xl font-extrabold text-slate-950 mt-2">
                {simulationResult.projectedCgpa.toFixed(2)}{' '}
                <span className="text-sm font-medium text-slate-500">/ 4.00</span>
              </p>
              <p
                className={`text-xs font-bold mt-1 ${
                  simulationResult.cgpaDelta >= 0 ? 'text-emerald-800' : 'text-rose-800'
                }`}
              >
                {simulationResult.cgpaDelta >= 0 ? '+' : ''}
                {simulationResult.cgpaDelta.toFixed(3)} vs current 3.42
              </p>
            </div>

            <div className="bg-gradient-to-b from-[#edf3fb] to-[#dfe9f7] rounded-xl border border-sky-300/90 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-950">
                <Activity className="w-4 h-4 text-sky-700" />
                <span>Simulated Term GPA</span>
              </div>
              <p className="text-2xl font-extrabold text-slate-950 mt-2">
                {simulationResult.termGpa.toFixed(2)}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Across {simulationResult.termCredits} simulated credit hours
              </p>
            </div>

            <div className="bg-gradient-to-b from-[#f2effb] to-[#e5dff7] rounded-xl border border-indigo-300/90 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-950">
                <Award className="w-4 h-4 text-indigo-700" />
                <span>Projected Standing</span>
              </div>
              <p className="text-xl font-extrabold text-slate-950 mt-2">
                {simulationResult.projectedCategory}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Next Term Max Load: {simulationResult.projectedMaxLoad} hrs
              </p>
            </div>

            <div className="bg-gradient-to-b from-[#edf6f2] to-[#dceee6] rounded-xl border border-emerald-300/90 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-950">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Projected Earned Hours</span>
              </div>
              <p className="text-2xl font-extrabold text-slate-950 mt-2">
                {simulationResult.projectedEarned}{' '}
                <span className="text-sm font-medium text-slate-500">/ 136</span>
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {136 - simulationResult.projectedEarned} hrs left to graduate
              </p>
            </div>
          </div>

          {simulationResult.isProbation && (
            <div className="px-4 py-3 rounded-xl bg-rose-100 border border-rose-400 text-rose-950 text-xs font-semibold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
              <span>
                Warning: This simulated outcome drops your CGPA below 2.00 and triggers an academic
                probation warning.
              </span>
            </div>
          )}

          {/* Simulated Courses Table */}
          <section className="bg-[#eef2f8] rounded-xl border border-slate-300 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Activity className="w-4 h-4 text-amber-600" />
                <span>Simulated Term Courses ({simulationResult.termCredits} / 21 hrs)</span>
              </div>
              <span className="text-xs text-slate-600">
                Select expected letter grades to recalculate CGPA in real time
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-500 font-semibold">
                    <th className="py-2.5 pr-3">Code</th>
                    <th className="py-2.5 px-3">Course Name</th>
                    <th className="py-2.5 px-3">Credits</th>
                    <th className="py-2.5 px-3">Rule / Ceiling</th>
                    <th className="py-2.5 px-3">Expected Grade</th>
                    <th className="py-2.5 px-3">Effective Points</th>
                    <th className="py-2.5 pl-3 text-right">Remove</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/90">
                  {courses.map((course) => {
                    const rawPts = GRADE_POINTS[course.expectedGrade];
                    const capPts =
                      course.isRetake && course.maxRetakeGrade
                        ? GRADE_POINTS[course.maxRetakeGrade]
                        : 4.0;
                    const effectivePts = Math.min(rawPts, capPts);
                    const wasCapped = rawPts > capPts;

                    return (
                      <tr key={course.id} className="hover:bg-white/60">
                        <td className="py-3 pr-3 font-mono font-bold text-slate-900 whitespace-nowrap">
                          {course.code}
                        </td>
                        <td className="py-3 px-3 font-semibold text-slate-900">{course.title}</td>
                        <td className="py-3 px-3 font-semibold text-slate-800 whitespace-nowrap">
                          {course.credits} cr
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          {course.isRetake ? (
                            <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-300 text-[11px] font-bold">
                              Retake • Max {course.maxRetakeGrade}
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-white border border-slate-300 text-slate-700 text-[11px] font-medium">
                              First Attempt (No Cap)
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <select
                            aria-label={`Expected grade for ${course.code}`}
                            value={course.expectedGrade}
                            onChange={(e) =>
                              handleGradeChange(course.id, e.target.value as LetterGrade)
                            }
                            className="px-2.5 py-1 rounded-lg bg-white border border-slate-300 font-bold text-slate-900"
                          >
                            {ALL_GRADES.map((g) => (
                              <option key={g} value={g}>
                                {g} ({GRADE_POINTS[g].toFixed(1)})
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-3 font-mono font-bold text-slate-900 whitespace-nowrap">
                          {effectivePts.toFixed(2)}
                          {wasCapped && (
                            <span className="ml-1.5 text-[10px] font-sans font-bold text-amber-900">
                              (Capped at {course.maxRetakeGrade})
                            </span>
                          )}
                        </td>
                        <td className="py-3 pl-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleRemoveCourse(course.id)}
                            aria-label={`Remove ${course.code}`}
                            className="p-1.5 rounded-lg bg-white border border-slate-300 text-rose-700 hover:bg-rose-50 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Add Custom Hypothetical Course */}
            <form
              onSubmit={handleAddCourse}
              className="pt-3 border-t border-slate-300/80 grid grid-cols-1 sm:grid-cols-12 gap-2.5 text-xs"
            >
              <input
                type="text"
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
                placeholder="Code (e.g. CS 430)"
                className="sm:col-span-2 px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-900"
              />
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Course Title"
                className="sm:col-span-5 px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-900"
              />
              <select
                value={newCredits}
                onChange={(e) => setNewCredits(Number(e.target.value))}
                className="sm:col-span-2 px-3 py-2 rounded-lg bg-white border border-slate-300 font-semibold text-slate-900"
              >
                <option value={2}>2 Credits</option>
                <option value={3}>3 Credits</option>
              </select>
              <select
                value={newGrade}
                onChange={(e) => setNewGrade(e.target.value as LetterGrade)}
                className="sm:col-span-1 px-2.5 py-2 rounded-lg bg-white border border-slate-300 font-bold text-slate-900"
              >
                {ALL_GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#0a192f] hover:bg-[#122747] text-amber-300 font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Course</span>
              </button>
            </form>
          </section>
        </main>
      </div>

    </div>
  );
}

export default SimulationPage;