import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Bot } from 'lucide-react';
import { Sidebar } from './Sidebar';

/**
 * Shell for every signed-in page: sidebar on the left, page on the right, assistant button (I2) floating.
 * Pages render ONLY their own content — never their own sidebar.
 */
export function AppLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-[#e4e9f1] text-slate-900">
      <Sidebar />
      <div className="lg:pl-64 min-h-screen flex flex-col min-w-0">
        <Outlet />
      </div>

      {pathname !== '/assistant' && (
        <button
          type="button"
          onClick={() => navigate('/assistant')}
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#08172c] hover:bg-[#102647] text-white border border-amber-400/50 shadow-lg text-xs font-semibold transition-all cursor-pointer"
        >
          <span className="w-6 h-6 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center">
            <Bot className="w-4 h-4" />
          </span>
          <span>Ask Advisor AI</span>
        </button>
      )}
    </div>
  );
}
