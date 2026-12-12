import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/useAuth';
import { HOME_BY_ROLE } from '@/config/pages';

type Kind = '403' | '404' | '500' | 'session-expired';

const CONTENT: Record<Kind, { title: string; text: string }> = {
  '403': { title: 'Not allowed', text: 'This page is not available for your role.' },
  '404': { title: 'Page not found', text: 'The page you are looking for does not exist.' },
  '500': { title: 'Something went wrong', text: 'The server could not complete the request. Please try again.' },
  'session-expired': { title: 'Session expired', text: 'Please sign in again to continue.' },
};

/** A8 — shared error and status pages. */
export function StatusPage({ kind }: { kind: Kind }) {
  const { activeRole } = useAuth();
  const { title, text } = CONTENT[kind];
  const target = kind === 'session-expired' || !activeRole ? '/login' : HOME_BY_ROLE[activeRole];

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#e4e9f1] p-6">
      <div className="max-w-md w-full rounded-2xl border border-slate-300 bg-white p-8 text-center space-y-3">
        {kind !== 'session-expired' && <p className="text-4xl font-bold text-[#08172c]">{kind}</p>}
        <h1 className="text-xl font-bold text-slate-900">{title}</h1>
        <p className="text-sm text-slate-600">{text}</p>
        <Link
          to={target}
          className="inline-block rounded-xl bg-[#08172c] px-4 py-2 text-sm font-semibold text-white hover:bg-[#102647]"
        >
          {target === '/login' ? 'Sign in' : 'Back to dashboard'}
        </Link>
      </div>
    </main>
  );
}
