import type { HTMLAttributes, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/cn';
import { cardTone, iconTone, type Tone } from './tones';

interface CardProps extends HTMLAttributes<HTMLElement> {
  tone?: Tone;
  /** Use 'none' when the card holds a full-width table. */
  padding?: 'md' | 'none';
}

/** Every content block on a page is a Card (a <section>). Use tone only to signal status (e.g. failed courses = danger). */
export function Card({ tone = 'neutral', padding = 'md', className, children, ...rest }: CardProps) {
  return (
    <section
      className={cn('rounded-xl border shadow-sm', cardTone[tone], padding === 'md' && 'p-5', className)}
      {...rest}
    >
      {children}
    </section>
  );
}

interface CardHeaderProps {
  title: string;
  icon?: LucideIcon;
  tone?: Tone;
  /** Small grey text under the title. */
  description?: string;
  /** Buttons or links on the right. */
  action?: ReactNode;
}

export function CardHeader({ title, icon: Icon, tone = 'neutral', description, action }: CardHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-3 mb-4">
      <div>
        <h2 className="flex items-center gap-2 text-sm font-bold text-ink">
          {Icon && <Icon className={cn('w-4 h-4', iconTone[tone])} />}
          {title}
        </h2>
        {description && <p className="text-xs text-ink-subtle mt-0.5">{description}</p>}
      </div>
      {action && <div className="flex items-center gap-2 shrink-0">{action}</div>}
    </div>
  );
}
