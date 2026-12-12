import { useEffect, useState } from 'react';
import { GraduationCap } from 'lucide-react';

const ROTATING_LINES = [
  'Check course eligibility and prerequisites before registration.',
  'Simulate semester and cumulative GPA with full rule clarity.',
  'Plan upcoming terms and track your graduation project smoothly.',
];

const TICKER_ITEMS = [
  'GPA Simulation',
  'Prerequisite Tree',
  'Retake Ceiling Rules',
  'Study Plan Builder',
  'Graduation Project',
];

export function AuthBrandPanel() {
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLineIndex((prev) => (prev + 1) % ROTATING_LINES.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[360px] lg:min-h-screen bg-[#08172c] text-slate-100 flex flex-col justify-between p-8 sm:p-12 overflow-hidden">
      {/* Slow Rotating Subtle Geometric Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-dashed border-amber-400/20 animate-[spin_28s_linear_infinite] motion-reduce:animate-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 w-56 h-56 rounded-full border border-amber-400/15 animate-[spin_18s_linear_infinite_reverse] motion-reduce:animate-none"
      />

      {/* Top Brand Header */}
      <div className="relative z-10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/35 flex items-center justify-center text-amber-400">
          <GraduationCap className="w-5 h-5" />
        </div>
        <div className="leading-tight">
          <p className="font-bold text-white text-sm tracking-tight">Smart Academic</p>
          <p className="font-semibold text-amber-400 text-xs">Advisor System</p>
        </div>
      </div>

      {/* Center Headline + Animated Rotating Line */}
      <div className="relative z-10 my-auto py-8 max-w-xl space-y-4">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
          Your Academic Journey,{' '}
          <span className="text-amber-400">Planned Smarter.</span>
        </h2>

        <p
          key={lineIndex}
          className="text-sm sm:text-base text-slate-300 leading-relaxed transition-opacity duration-500 motion-reduce:transition-none"
        >
          {ROTATING_LINES[lineIndex]}
        </p>

        <div className="flex items-center gap-2 pt-1">
          {ROTATING_LINES.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show highlight ${i + 1}`}
              onClick={() => setLineIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === lineIndex ? 'w-7 bg-amber-400' : 'w-2 bg-white/25 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Bottom Subtle Pill Strip + Copyright */}
      <div className="relative z-10 space-y-4">
        <div className="flex flex-wrap gap-2">
          {TICKER_ITEMS.map((label, idx) => (
            <span
              key={label}
              style={{ animationDelay: `${idx * 250}ms` }}
              className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-[11px] text-slate-300 animate-pulse motion-reduce:animate-none"
            >
              {label}
            </span>
          ))}
        </div>

        <p className="text-xs text-slate-400">2026 Smart Academic Advisor</p>
      </div>
    </div>
  );
}

export default AuthBrandPanel;