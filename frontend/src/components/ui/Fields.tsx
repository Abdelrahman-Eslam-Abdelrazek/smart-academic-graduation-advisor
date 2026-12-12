import type { SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

// TextField lives in components/common/TextField.tsx. These follow the same look: label on top, error under.

const control = 'w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-ink focus:outline-none';
const border = (error?: string) => (error ? 'border-red-400 focus:border-red-500' : 'border-slate-300 focus:border-slate-900');

interface Base {
  id: string;
  label: string;
  error?: string;
}

export function SelectField({ id, label, error, children, className, ...rest }: Base & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">{label}</label>
      <select id={id} aria-invalid={Boolean(error)} className={cn(control, border(error), className)} {...rest}>
        {children}
      </select>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function TextAreaField({ id, label, error, className, ...rest }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">{label}</label>
      <textarea id={id} rows={4} aria-invalid={Boolean(error)} className={cn(control, border(error), className)} {...rest} />
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
