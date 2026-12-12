import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Bell, Calendar, CheckCircle2, Database, Info, RefreshCw } from 'lucide-react';
import type { RegistrationCheckItem } from './Registration.types';
import { INITIAL_ITEMS } from './Registration.mock';

export function RegistrationPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState<RegistrationCheckItem[]>(INITIAL_ITEMS);
  const [onlySelected, setOnlySelected] = useState(true);
  const [checkedNotice, setCheckedNotice] = useState(false);

  const visibleItems = useMemo(() => {
    return onlySelected ? items.filter((i) => i.inActivePlan) : items;
  }, [items, onlySelected]);

  const selectedCredits = useMemo(() => {
    return items.filter((i) => i.inActivePlan).reduce((sum, i) => sum + i.credits, 0);
  }, [items]);

  const toggleInPlan = (code: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.code === code ? { ...item, inActivePlan: !item.inActivePlan } : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#e4e9f1] text-slate-900">

      {/* Main Content */}
      <div className="min-h-screen flex flex-col min-w-0">
        <header className="sticky top-0 z-10 bg-[#f4f6fa]/95 backdrop-blur-xs border-b border-slate-300/90 px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500 font-medium">Student / Registration (B8)</p>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Registration &amp; Plan Alignment Check
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/90 border border-emerald-300 text-emerald-900 text-xs font-semibold">
              <Database className="w-3.5 h-3.5 text-emerald-700" />
              <span>Target Term: Fall 2026 • Max Load: 21 hrs</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setCheckedNotice(true);
                setTimeout(() => setCheckedNotice(false), 2600);
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0a192f] hover:bg-[#122747] text-amber-300 text-xs font-bold transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Verify Alignment</span>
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
                <p className="text-[11px] text-slate-500">{selectedCredits} / 21 Hrs Planned</p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-6 mt-4 px-4 py-2.5 rounded-xl bg-amber-100/90 border border-amber-400 text-amber-950 text-xs font-semibold flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-800 shrink-0" />
          <span>
            No Direct Course Registration (FR-SPL-13): This page compares your plan against next
            term eligibility so you can register accurately in the official university portal.
          </span>
        </div>

        {checkedNotice && (
          <div className="mx-6 mt-3 px-4 py-2.5 rounded-lg bg-emerald-100 border border-emerald-400 text-emerald-950 text-xs font-semibold">
            Alignment check completed: {selectedCredits} credit hours selected out of 21 max load.
          </div>
        )}

        <main className="p-6 space-y-5 max-w-[1440px] w-full mx-auto">
          {/* Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-gradient-to-b from-[#edf6f2] to-[#dceee6] rounded-xl border border-emerald-300/90 p-4 shadow-sm">
              <p className="text-xs font-bold text-emerald-950">Selected Term Credits</p>
              <p className="text-2xl font-extrabold text-slate-950 mt-1">
                {selectedCredits} <span className="text-sm font-medium text-slate-500">/ 21 hrs</span>
              </p>
              <p className="text-[11px] text-slate-600 mt-0.5">
                {selectedCredits <= 21 ? 'Within Category A load limit' : 'Exceeds 21-hour limit'}
              </p>
            </div>

            <div className="bg-gradient-to-b from-[#fbf3e2] to-[#f3e6ca] rounded-xl border border-amber-400/90 p-4 shadow-sm">
              <p className="text-xs font-bold text-amber-900">Active Plan Source</p>
              <p className="text-base font-extrabold text-slate-950 mt-1">
                4-Year Standard AI Track Plan
              </p>
              <button
                type="button"
                onClick={() => navigate('/student/plans')}
                className="text-[11px] font-bold text-amber-950 underline mt-0.5 cursor-pointer"
              >
                Change Active Plan (B6) →
              </button>
            </div>

            <div className="bg-gradient-to-b from-[#edf3fb] to-[#dfe9f7] rounded-xl border border-sky-300/90 p-4 shadow-sm">
              <p className="text-xs font-bold text-sky-950">Official Portal Action</p>
              <p className="text-sm font-extrabold text-slate-950 mt-1">
                Planning Checklist Only
              </p>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Submit final course selection in university SIS
              </p>
            </div>
          </div>

          {/* Filter Bar + Comparison Table */}
          <section className="bg-[#eef2f8] rounded-xl border border-slate-300 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Calendar className="w-4 h-4 text-amber-600" />
                <span>Plan vs. Next-Term Eligibility Checklist</span>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setOnlySelected(true)}
                  className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                    onlySelected
                      ? 'bg-[#0a192f] text-amber-300'
                      : 'bg-white border border-slate-300 text-slate-700'
                  }`}
                >
                  In Active Plan ({items.filter((i) => i.inActivePlan).length})
                </button>
                <button
                  type="button"
                  onClick={() => setOnlySelected(false)}
                  className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                    !onlySelected
                      ? 'bg-[#0a192f] text-amber-300'
                      : 'bg-white border border-slate-300 text-slate-700'
                  }`}
                >
                  All Candidate Courses ({items.length})
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-500 font-semibold">
                    <th className="py-2.5 pr-3">Include</th>
                    <th className="py-2.5 px-3">Code &amp; Course</th>
                    <th className="py-2.5 px-3">Credits</th>
                    <th className="py-2.5 px-3">Alignment Status</th>
                    <th className="py-2.5 pl-3">Eligibility &amp; Guidance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/90">
                  {visibleItems.map((item) => (
                    <tr key={item.code} className="hover:bg-white/65">
                      <td className="py-3 pr-3 whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={item.inActivePlan}
                          onChange={() => toggleInPlan(item.code)}
                          aria-label={`Include ${item.code}`}
                          className="w-4 h-4 rounded border-slate-400 cursor-pointer"
                        />
                      </td>
                      <td className="py-3 px-3">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(
                              `/student/courses/${item.code.toLowerCase().replace(/\s+/g, '-')}`
                            )
                          }
                          className="text-left hover:underline cursor-pointer"
                        >
                          <span className="font-mono font-bold text-slate-950">{item.code}</span>
                          <span className="font-semibold text-slate-800 ml-2">{item.title}</span>
                        </button>
                      </td>
                      <td className="py-3 px-3 font-semibold text-slate-800 whitespace-nowrap">
                        {item.credits} cr
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${
                            item.status === 'Aligned & Ready'
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                              : item.status === 'Needs Advisor Approval'
                                ? 'bg-amber-100 text-amber-950 border-amber-300'
                                : 'bg-rose-100 text-rose-900 border-rose-300'
                          }`}
                        >
                          {item.status === 'Aligned & Ready' ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : (
                            <AlertTriangle className="w-3 h-3" />
                          )}
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3 pl-3 text-slate-700">
                        <p className="font-medium">{item.note}</p>
                        {item.alternative && (
                          <p className="text-[11px] font-semibold text-amber-950 mt-0.5">
                            Alternative: {item.alternative}
                          </p>
                        )}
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

export default RegistrationPage;