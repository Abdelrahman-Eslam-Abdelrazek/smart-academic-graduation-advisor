import { cn } from '@/lib/cn';

/** Progress with the numbers written as text (e.g. 98 / 136 hours). */
export function ProgressBar({ value, max, label, tone = 'brand' }: { value: number; max: number; label: string; tone?: 'brand' | 'accent' | 'success' }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  const fill = { brand: 'bg-brand-700', accent: 'bg-accent-500', success: 'bg-emerald-600' }[tone];
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="font-semibold text-ink-muted">{label}</span>
        <span className="font-bold text-ink">
          {value} / {max} ({pct}%)
        </span>
      </div>
      <div className="h-2 rounded-full bg-slate-200 overflow-hidden" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label={label}>
        <div className={cn('h-full rounded-full', fill)} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
