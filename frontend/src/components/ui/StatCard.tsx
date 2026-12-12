import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';
import { cardTone, iconTone, type Tone } from './tones';

interface Props {
  label: string;
  value: string | number;
  /** Small line under the value, e.g. "of 136 hours". */
  hint?: string;
  icon?: LucideIcon;
  tone?: Tone;
}

/** Number tile for dashboards (CGPA, earned hours, pending reviews…). Put 3–4 in a row. */
export function StatCard({ label, value, hint, icon: Icon, tone = 'neutral' }: Props) {
  return (
    <div className={cn('rounded-xl border p-4 shadow-sm', cardTone[tone])}>
      <div className="flex items-center gap-2 text-xs font-semibold text-ink-muted">
        {Icon && <Icon className={cn('w-4 h-4', iconTone[tone])} />}
        {label}
      </div>
      <p className="mt-2 text-2xl font-bold text-ink">{value}</p>
      {hint && <p className="text-[11px] text-ink-subtle mt-0.5">{hint}</p>}
    </div>
  );
}
