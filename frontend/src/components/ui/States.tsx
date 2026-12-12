import type { ReactNode } from 'react';
import { AlertTriangle, Inbox, Loader2, RefreshCw } from 'lucide-react';
import { Button } from './Button';

// Every list/page MUST handle these 3 states (pages guide rule). Use these components so they look the same everywhere.

export function LoadingState({ label = 'Loading…' }: { label?: string }) {
  return (
    <div role="status" className="flex items-center justify-center gap-2 py-10 text-sm text-ink-subtle">
      <Loader2 className="w-4 h-4 animate-spin" />
      {label}
    </div>
  );
}

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center text-center gap-2 py-10">
      <Inbox className="w-8 h-8 text-slate-400" />
      <p className="text-sm font-semibold text-ink">{title}</p>
      {text && <p className="text-xs text-ink-subtle max-w-sm">{text}</p>}
      {action}
    </div>
  );
}

export function ErrorState({ text = 'Something went wrong while loading.', onRetry }: { text?: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-center justify-center text-center gap-2 py-10">
      <AlertTriangle className="w-8 h-8 text-rose-600" />
      <p className="text-sm font-semibold text-ink">{text}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" icon={RefreshCw} onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}
