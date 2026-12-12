import { cn } from '@/lib/cn';

interface Props<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  /** Optional count shown next to each option. */
  counts?: Partial<Record<T, number>>;
  label?: string;
}

/** Segmented filter / tabs (All · Pending · Approved …). Use above lists and tables. */
export function FilterChips<T extends string>({ options, value, onChange, counts, label = 'Filter' }: Props<T>) {
  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap items-center gap-1.5">
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt)}
            className={cn(
              'px-3 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer',
              active ? 'bg-brand-800 text-accent-400 border-brand-800' : 'bg-white text-ink-muted border-slate-300 hover:bg-slate-50',
            )}
          >
            {opt}
            {counts?.[opt] !== undefined && <span className="ml-1.5 opacity-70">{counts[opt]}</span>}
          </button>
        );
      })}
    </div>
  );
}
