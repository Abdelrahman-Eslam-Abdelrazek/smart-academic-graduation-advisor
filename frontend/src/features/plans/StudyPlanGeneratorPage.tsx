import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, CheckCircle2, ClipboardList, Database, Info, Save, Sparkles } from 'lucide-react';
import type { PaceMode, PriorityMode, GeneratedTerm } from './StudyPlanGenerator.types';

export function StudyPlanGeneratorPage() {
  const navigate = useNavigate();

  const [planName, setPlanName] = useState('Custom Fall 2026 Graduation Plan');
  const [specialization, setSpecialization] = useState('Artificial Intelligence');
  const [pace, setPace] = useState<PaceMode>('Standard');
  const [priority, setPriority] = useState<PriorityMode>('Balanced');
  const [includeSummer, setIncludeSummer] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  const generatedTerms = useMemo<GeneratedTerm[]>(() => {
    const fallTarget = pace === 'Light' ? 12 : pace === 'Accelerated' ? 18 : 15;
    const springTarget = pace === 'Light' ? 12 : pace === 'Accelerated' ? 15 : 15;

    const fallCourses =
      priority === 'Retakes First'
        ? [
            { code: 'MATH 310', title: 'Numerical Analysis', credits: 3, tag: 'Retake • Max B+' },
            { code: 'CS 340', title: 'Theory of Computation', credits: 3, tag: 'Retake • Max C+' },
            { code: 'CS 498', title: 'Graduation Project I', credits: 3, tag: 'GP I' },
            { code: 'CS 311', title: 'Artificial Intelligence', credits: 3 },
            { code: 'CS 312', title: 'Distributed Systems', credits: 3 },
          ].slice(0, Math.max(4, Math.round(fallTarget / 3)))
        : [
            { code: 'CS 498', title: 'Graduation Project I', credits: 3, tag: 'GP I' },
            { code: 'CS 311', title: 'Artificial Intelligence', credits: 3 },
            { code: 'CS 312', title: 'Distributed Systems', credits: 3 },
            { code: 'MATH 310', title: 'Numerical Analysis', credits: 3, tag: 'Retake • Max B+' },
            { code: 'CS 313', title: 'Embedded Systems', credits: 3, tag: 'Elective' },
          ].slice(0, Math.max(4, Math.round(fallTarget / 3)));

    const springCourses = [
      { code: 'CS 499', title: 'Graduation Project II', credits: 3, tag: 'GP II' },
      { code: 'CS 422', title: 'Computer Vision & Deep Learning', credits: 3, tag: 'Elective' },
      { code: 'CS 430', title: 'Information Security', credits: 3 },
      { code: 'CS 415', title: 'Human-Computer Interaction', credits: 3 },
      { code: 'ELEC 310', title: 'Cloud Architecture', credits: 3, tag: 'Elective' },
    ].slice(0, Math.max(4, Math.round(springTarget / 3)));

    const list: GeneratedTerm[] = [
      {
        term: 'Fall 2026',
        maxLoad: 21,
        courses: fallCourses,
      },
      {
        term: 'Spring 2027',
        maxLoad: 21,
        courses: springCourses,
      },
    ];

    if (includeSummer || pace === 'Accelerated') {
      list.push({
        term: 'Summer 2027',
        maxLoad: 6,
        courses: [
          { code: 'CS 445', title: 'Natural Language Processing', credits: 3, tag: 'Elective' },
          { code: 'HUM 401', title: 'Professional Ethics & Law', credits: 2 },
        ],
      });
    } else {
      list.push({
        term: 'Fall 2027',
        maxLoad: 21,
        courses: [
          { code: 'CS 445', title: 'Natural Language Processing', credits: 3, tag: 'Elective' },
          { code: 'HUM 401', title: 'Professional Ethics & Law', credits: 2 },
        ],
      });
    }

    return list;
  }, [pace, priority, includeSummer]);

  const handleSavePlan = () => {
    setSavedBanner(true);
    setTimeout(() => {
      navigate('/student/plans');
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#e4e9f1] text-slate-900">

      {/* Main Content */}
      <div className="min-h-screen flex flex-col min-w-0">
        <header className="sticky top-0 z-10 bg-[#f4f6fa]/95 backdrop-blur-xs border-b border-slate-300/90 px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/student/plans')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-semibold text-slate-800 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Study Plans</span>
            </button>
            <div>
              <p className="text-xs text-slate-500 font-medium">
                Student / Study Plans / Generator (B5)
              </p>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Study Plan Generator
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/90 border border-emerald-300 text-emerald-900 text-xs font-semibold">
              <Database className="w-3.5 h-3.5 text-emerald-700" />
              <span>Cat A • Max 21 hrs / Term • Summer Max 6 hrs</span>
            </div>

            <button
              type="button"
              onClick={handleSavePlan}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0a192f] hover:bg-[#122747] text-amber-300 text-xs font-bold transition-colors cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Plan</span>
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
                <p className="text-[11px] text-slate-500">98 / 136 Hrs</p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-6 mt-4 px-4 py-2.5 rounded-xl bg-amber-100/90 border border-amber-400 text-amber-950 text-xs font-semibold flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-800 shrink-0" />
          <span>
            Rules-Driven Advisory Generator (FR-SPL-13): Generated plans enforce prerequisites,
            sequence rules (CS 498 before CS 499), and credit load limits.
          </span>
        </div>

        {savedBanner && (
          <div className="mx-6 mt-3 px-4 py-2.5 rounded-lg bg-emerald-100 border border-emerald-400 text-emerald-950 text-xs font-semibold">
            Plan &ldquo;{planName}&rdquo; saved. Redirecting to Study Plans...
          </div>
        )}

        <main className="p-6 space-y-5 max-w-[1440px] w-full mx-auto">
          {/* Generator Controls */}
          <section className="bg-[#eef2f8] rounded-xl border border-slate-300 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Plan Generation Parameters</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Plan Name</label>
                <input
                  type="text"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-900 font-medium"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Specialization</label>
                <select
                  value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-900 font-semibold"
                >
                  <option value="Artificial Intelligence">Artificial Intelligence</option>
                  <option value="Backend Systems">Backend Systems</option>
                  <option value="Cyber Security">Cyber Security</option>
                  <option value="Internet of Things">Internet of Things</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Workload Pace</label>
                <select
                  value={pace}
                  onChange={(e) => setPace(e.target.value as PaceMode)}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-900 font-semibold"
                >
                  <option value="Standard">Standard (15 hrs / term)</option>
                  <option value="Accelerated">Accelerated (Up to max load)</option>
                  <option value="Light">Light / Recovery (12 hrs / term)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Scheduling Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as PriorityMode)}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-900 font-semibold"
                >
                  <option value="Balanced">Balanced Roadmap</option>
                  <option value="Retakes First">Retakes First</option>
                  <option value="Core & GP First">Core &amp; GP First</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-300/80 text-xs">
              <label className="inline-flex items-center gap-2 font-semibold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeSummer}
                  onChange={(e) => setIncludeSummer(e.target.checked)}
                  className="rounded border-slate-400"
                />
                <span>Include Summer Term (up to 6 credit hours)</span>
              </label>

              <span className="text-slate-600 font-medium">
                Track: <strong>{specialization}</strong> • Pace: <strong>{pace}</strong>
              </span>
            </div>
          </section>

          {/* Generated Roadmap Preview */}
          <section className="bg-[#f2efe7] rounded-xl border border-amber-300/90 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <ClipboardList className="w-4 h-4 text-amber-600" />
                <span>Generated Semester Preview</span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="w-3.5 h-3.5" />
                All Rules Satisfied
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {generatedTerms.map((block) => {
                const totalCr = block.courses.reduce((sum, c) => sum + c.credits, 0);
                return (
                  <div
                    key={block.term}
                    className="bg-white/85 rounded-xl border border-amber-300/80 p-4 flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <span className="text-xs font-bold text-slate-950">{block.term}</span>
                        <span className="text-[11px] font-semibold text-slate-600">
                          {totalCr} / {block.maxLoad} hrs
                        </span>
                      </div>

                      <div className="space-y-2">
                        {block.courses.map((c) => (
                          <div
                            key={c.code}
                            className="p-2.5 rounded-lg bg-[#f4f6fa] border border-slate-200 flex items-center justify-between gap-2 text-xs"
                          >
                            <div>
                              <span className="font-mono font-bold text-slate-950">{c.code}</span>
                              <p className="text-slate-700 font-medium">{c.title}</p>
                            </div>
                            <div className="text-right shrink-0">
                              <span className="font-bold text-slate-900">{c.credits} cr</span>
                              {c.tag && (
                                <p className="text-[10px] font-semibold text-amber-900 bg-amber-100 border border-amber-300 px-1.5 py-0.5 rounded mt-0.5">
                                  {c.tag}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200 flex justify-between text-[11px] font-semibold text-slate-600">
                      <span>Planned Load</span>
                      <span className="text-slate-950 font-bold">{totalCr} Credit Hours</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>

    </div>
  );
}

export default StudyPlanGeneratorPage;