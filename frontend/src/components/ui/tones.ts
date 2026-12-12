// Status tones. Every status is shown with TEXT + colour, never colour alone (WCAG).
// success = passed / approved / eligible · warning = pending / at risk · danger = failed / rejected / blocked
// info = in progress / informational · neutral = draft / not started

export type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export const badgeTone: Record<Tone, string> = {
  neutral: 'bg-slate-100 text-slate-700 border-slate-300',
  success: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  warning: 'bg-amber-100 text-amber-950 border-amber-300',
  danger: 'bg-rose-100 text-rose-900 border-rose-300',
  info: 'bg-sky-100 text-sky-900 border-sky-300',
};

export const cardTone: Record<Tone, string> = {
  neutral: 'bg-card border-slate-300',
  success: 'bg-card-success border-emerald-300',
  warning: 'bg-card-warning border-amber-300',
  danger: 'bg-card-danger border-rose-300',
  info: 'bg-card-info border-sky-300',
};

export const iconTone: Record<Tone, string> = {
  neutral: 'text-brand-700',
  success: 'text-emerald-700',
  warning: 'text-amber-700',
  danger: 'text-rose-700',
  info: 'text-sky-700',
};
