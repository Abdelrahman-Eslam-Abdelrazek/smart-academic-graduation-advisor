import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { useAuth } from '@/features/auth/useAuth';

interface Props {
  /** Page code from the pages guide, e.g. "C1". Shown in the breadcrumb. */
  code: string;
  /** Section name in the breadcrumb, e.g. "Project". */
  section: string;
  title: string;
  /** Page-level buttons (Export, Create, …) shown on the right. */
  actions?: ReactNode;
}

/** Sticky top bar of every signed-in page: breadcrumb, title, actions, notifications bell, user. */
export function PageHeader({ code, section, title, actions }: Props) {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-10 bg-surface/95 backdrop-blur-xs border-b border-slate-300/90 px-6 py-3 flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-xs text-ink-subtle font-medium">
          {section} / {title} ({code})
        </p>
        <h1 className="text-xl font-bold text-ink tracking-tight">{title}</h1>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {actions}
        <button
          type="button"
          onClick={() => navigate('/notifications')}
          aria-label="Notifications"
          className="relative p-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-ink-muted cursor-pointer"
        >
          <Bell className="w-4 h-4" />
        </button>
        {user && (
          <div className="flex items-center gap-2.5 pl-1">
            <div className="w-8 h-8 rounded-full bg-accent-100 border border-accent-400 flex items-center justify-center text-xs font-bold text-amber-950">
              {user.fullName.charAt(0)}
            </div>
            <div className="leading-tight">
              <p className="text-xs font-bold text-ink">{user.fullName}</p>
              <p className="text-[11px] text-ink-subtle">{user.userName}</p>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

/** Content area under the header. Put Cards inside; use grid-cols-12 for multi-column layouts. */
export function PageBody({ children }: { children: ReactNode }) {
  return <main className="flex-1 p-6 space-y-6">{children}</main>;
}
