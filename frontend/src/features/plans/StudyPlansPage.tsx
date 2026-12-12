import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Bell, CheckCircle2, ClipboardList, Database, Download, Info, Plus, Trash2 } from 'lucide-react';
import type { SavedStudyPlan } from './StudyPlans.types';
import { INITIAL_PLANS } from './StudyPlans.mock';

export function StudyPlansPage() {
  const navigate = useNavigate();
  const [plans, setPlans] = useState<SavedStudyPlan[]>(INITIAL_PLANS);
  const [selectedPlanId, setSelectedPlanId] = useState<string>('plan-1');
  const [notice, setNotice] = useState<string | null>(null);

  const selectedPlan = plans.find((p) => p.id === selectedPlanId) ?? plans[0];

  const handleSetActive = (id: string) => {
    setPlans((prev) =>
      prev.map((p) => ({
        ...p,
        status: p.id === id ? 'Active' : 'Draft',
      }))
    );
    setNotice('Active study plan updated and synced with Dashboard (B1).');
    setTimeout(() => setNotice(null), 2600);
  };

  const handleDeletePlan = (id: string) => {
    if (plans.length <= 1) return;
    const remaining = plans.filter((p) => p.id !== id);
    setPlans(remaining);
    if (selectedPlanId === id) {
      setSelectedPlanId(remaining[0].id);
    }
    setNotice('Draft plan removed.');
    setTimeout(() => setNotice(null), 2400);
  };

  return (
    <div className="min-h-screen bg-[#e4e9f1] text-slate-900">

      {/* Main Content */}
      <div className="min-h-screen flex flex-col min-w-0">
        <header className="sticky top-0 z-10 bg-[#f4f6fa]/95 backdrop-blur-xs border-b border-slate-300/90 px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500 font-medium">Student / Study Plans (B6)</p>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Saved Study Plans &amp; Roadmaps
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/90 border border-emerald-300 text-emerald-900 text-xs font-semibold">
              <Database className="w-3.5 h-3.5 text-emerald-700" />
              <span>Rules Engine Ready • Cat A (Max 21 hrs)</span>
            </div>

            <button
              type="button"
              onClick={() => navigate('/student/plans/new')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0a192f] hover:bg-[#122747] text-amber-300 text-xs font-bold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Generate New Plan (B5)</span>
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
                <p className="text-[11px] text-slate-500">38 Hrs Remaining</p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-6 mt-4 px-4 py-2.5 rounded-xl bg-amber-100/90 border border-amber-400 text-amber-950 text-xs font-semibold flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-800 shrink-0" />
          <span>
            Advisory Roadmap Only (FR-SPL-13): Study plans guide your semester selection and do not
            auto-enroll courses in the university registrar.
          </span>
        </div>

        {notice && (
          <div className="mx-6 mt-3 px-4 py-2 rounded-lg bg-emerald-100 border border-emerald-400 text-emerald-950 text-xs font-semibold">
            {notice}
          </div>
        )}

        <main className="p-6 space-y-5 max-w-[1440px] w-full mx-auto">
          {/* Saved Plans Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {plans.map((plan) => {
              const isSelected = plan.id === selectedPlan?.id;
              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`rounded-xl border p-4 shadow-sm transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#fbf3e2] border-amber-500 ring-1 ring-amber-400'
                      : 'bg-[#eef2f8] border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold border ${
                            plan.status === 'Active'
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                              : 'bg-slate-200 text-slate-700 border-slate-300'
                          }`}
                        >
                          {plan.status}
                        </span>
                        <span className="text-[11px] text-slate-500">Created: {plan.createdAt}</span>
                      </div>
                      <h2 className="text-base font-bold text-slate-950 mt-1.5">{plan.name}</h2>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {plan.status !== 'Active' && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSetActive(plan.id);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#0a192f] text-amber-300 text-[11px] font-bold cursor-pointer"
                        >
                          Set Active
                        </button>
                      )}
                      {plans.length > 1 && plan.status !== 'Active' && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeletePlan(plan.id);
                          }}
                          aria-label="Delete draft plan"
                          className="p-1.5 rounded-lg bg-white border border-slate-300 text-rose-700 hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-slate-300/70 text-xs">
                    <div>
                      <p className="text-slate-500">Target Graduation</p>
                      <p className="font-bold text-slate-900">{plan.targetGraduation}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Specialization</p>
                      <p className="font-bold text-slate-900">{plan.specialization}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Remaining Covered</p>
                      <p className="font-bold text-emerald-800">{plan.totalPlannedHours} / 38 hrs</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Selected Plan Semester-by-Semester Breakdown */}
          {selectedPlan && (
            <section className="bg-[#eef2f8] rounded-xl border border-slate-300 p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <ClipboardList className="w-4 h-4 text-amber-600" />
                  <span>Semester Breakdown: {selectedPlan.name}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigate('/student/simulation')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-900 cursor-pointer"
                  >
                    <Activity className="w-3.5 h-3.5 text-amber-600" />
                    <span>Simulate GPA Impact (B7)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setNotice(`Exported "${selectedPlan.name}" to PDF.`);
                      setTimeout(() => setNotice(null), 2500);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0a192f] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-400" />
                    <span>Export Plan PDF</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {selectedPlan.semesters.map((sem) => (
                  <div
                    key={sem.term}
                    className="bg-white/85 rounded-xl border border-slate-300 p-4 flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <span className="text-xs font-bold text-slate-950">{sem.term}</span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800">
                          <CheckCircle2 className="w-3 h-3" />
                          Valid Load
                        </span>
                      </div>

                      <div className="space-y-2">
                        {sem.courses.map((c) => (
                          <div
                            key={c.code}
                            onClick={() =>
                              navigate(`/student/courses/${c.code.toLowerCase().replace(/\s+/g, '-')}`)
                            }
                            className="p-2.5 rounded-lg bg-[#f4f6fa] border border-slate-200 hover:border-amber-400 flex items-center justify-between gap-2 text-xs cursor-pointer"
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

                    <div className="pt-2 border-t border-slate-200 flex justify-between text-[11px] text-slate-600 font-semibold">
                      <span>Total Term Credits</span>
                      <span className="text-slate-950 font-bold">{sem.credits} Credit Hours</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>

    </div>
  );
}

export default StudyPlansPage;