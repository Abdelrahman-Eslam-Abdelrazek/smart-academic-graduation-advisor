import type { ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { Tone } from './tones';

const styles: Record<Tone, string> = {
  neutral: 'bg-slate-100 border-slate-300 text-slate-800',
  info: 'bg-sky-50 border-sky-300 text-sky-950',
  success: 'bg-emerald-50 border-emerald-300 text-emerald-950',
  warning: 'bg-amber-50 border-amber-300 text-amber-950',
  danger: 'bg-rose-50 border-rose-300 text-rose-950',
};
const icons = { neutral: Info, info: Info, success: CheckCircle2, warning: AlertTriangle, danger: XCircle };

/**
 * Inline message / banner. Examples: "AI service unavailable", "University data may be outdated",
 * "Your team is not eligible", "Plans are recommendations only".
 */
export function Alert({ tone = 'info', title, children, action }: { tone?: Tone; title?: string; children?: ReactNode; action?: ReactNode }) {
  const Icon = icons[tone];
  return (
    <div role={tone === 'danger' ? 'alert' : 'status'} className={cn('flex items-start gap-3 rounded-lg border px-4 py-3 text-xs', styles[tone])}>
      <Icon className="w-4 h-4 mt-0.5 shrink-0" />
      <div className="flex-1 space-y-0.5">
        {title && <p className="font-bold">{title}</p>}
        {children && <div>{children}</div>}
      </div>
      {action}
    </div>
  );
}
