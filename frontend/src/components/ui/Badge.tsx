import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { badgeTone, type Tone } from './tones';

/** Status label. The text IS the status ("Approved", "Pending", "Not eligible"); colour only supports it. */
export function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-semibold whitespace-nowrap', badgeTone[tone])}>
      {children}
    </span>
  );
}

/**
 * One place that maps every workflow status in the system to a tone, so the same word always has the same colour.
 * Add new statuses here instead of choosing colours in pages.
 */
const STATUS_TONE: Record<string, Tone> = {
  // academic
  Passed: 'success', Failed: 'danger', 'Withdrawn-F': 'danger', Incomplete: 'warning', 'In progress': 'info',
  Available: 'success', Unavailable: 'danger', 'Not taken': 'neutral',
  // GPIR workflow
  Draft: 'neutral', Pending: 'warning', Accepted: 'success', Declined: 'danger',
  Approved: 'success', Rejected: 'danger', 'Under review': 'info', Ongoing: 'info', Archived: 'neutral',
  Eligible: 'success', 'Not eligible': 'danger', Blocked: 'danger', Overdue: 'danger', Late: 'warning',
  Taken: 'neutral', Locked: 'neutral',
  // data source
  API: 'info', Manual: 'warning', Dummy: 'neutral',
};

export function StatusBadge({ status }: { status: string }) {
  return <Badge tone={STATUS_TONE[status] ?? 'neutral'}>{status}</Badge>;
}
