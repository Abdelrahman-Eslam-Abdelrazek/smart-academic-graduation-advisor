import { Check, Clock, X } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface TimelineStep {
  label: string;
  state: 'done' | 'current' | 'rejected' | 'upcoming';
  /** e.g. "Dr. Ahmed · 12 Dec 2026" */
  meta?: string;
  comment?: string;
}

const dot = {
  done: 'bg-emerald-600 text-white',
  current: 'bg-accent-500 text-slate-950',
  rejected: 'bg-rose-600 text-white',
  upcoming: 'bg-slate-200 text-slate-500',
};
const stateText = { done: 'Approved', current: 'Waiting', rejected: 'Rejected', upcoming: 'Not started' };

/** Approval / status history: Supervision → Doctor → TA → Admin, time-plan approvals, project status history. */
export function Timeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="space-y-4">
      {steps.map((s, i) => {
        const Icon = s.state === 'done' ? Check : s.state === 'rejected' ? X : Clock;
        return (
          <li key={s.label} className="relative flex gap-3">
            {i < steps.length - 1 && <span className="absolute left-3 top-7 bottom-[-1rem] w-px bg-slate-300" aria-hidden />}
            <span className={cn('w-6 h-6 rounded-full flex items-center justify-center shrink-0', dot[s.state])}>
              <Icon className="w-3.5 h-3.5" />
            </span>
            <div className="text-xs">
              <p className="font-bold text-ink">
                {s.label} <span className="font-semibold text-ink-subtle">— {stateText[s.state]}</span>
              </p>
              {s.meta && <p className="text-ink-subtle">{s.meta}</p>}
              {s.comment && <p className="mt-1 text-ink-muted italic">“{s.comment}”</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
