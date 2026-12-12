import { NavLink, useNavigate } from 'react-router-dom';
import { GraduationCap, LogOut, Palette, User } from 'lucide-react';
import { PAGE_BY_CODE, SIDEBAR_BY_ROLE } from '@/config/pages';
import { useAuth } from '@/features/auth/useAuth';

/** Left navy sidebar. The items come from SIDEBAR_BY_ROLE in src/config/pages.ts. */
export function Sidebar() {
  const { activeRole, logout } = useAuth();
  const navigate = useNavigate();
  const items = activeRole ? SIDEBAR_BY_ROLE[activeRole].map((code) => PAGE_BY_CODE[code]) : [];

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors ${
      isActive
        ? 'bg-[#e7a93c] text-slate-950 font-semibold shadow-sm'
        : 'text-slate-300 hover:bg-white/5 hover:text-white'
    }`;

  return (
    <aside className="w-full lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 bg-[#08172c] text-slate-200 flex flex-col justify-between z-20 shrink-0">
      <div className="min-h-0 flex flex-col">
        <div className="px-4 py-3 flex items-center gap-3 border-b border-white/10 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <p className="font-bold text-white text-sm">Smart Academic</p>
            <p className="font-bold text-amber-400 text-sm">Advisor</p>
          </div>
        </div>

        <nav className="p-2 space-y-0.5 overflow-y-auto" aria-label="Main navigation">
          {items.map((page) => {
            const Icon = page.icon;
            return (
              <NavLink key={page.code} to={page.path} end={page.path === '/project'} className={linkClass}>
                <Icon className="w-3.5 h-3.5 shrink-0 text-amber-400/85" />
                <span className="truncate">{page.title}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="px-2.5 py-2 border-t border-white/15 bg-[#061222] space-y-1 shrink-0">
        {import.meta.env.DEV && (
          <NavLink to="/design-system" className={linkClass}>
            <Palette className="w-4 h-4 text-amber-400/90 shrink-0" />
            <span>Design System (dev)</span>
          </NavLink>
        )}
        <NavLink to="/profile" className={linkClass}>
          <User className="w-4 h-4 text-amber-400/90 shrink-0" />
          <span>My Profile</span>
        </NavLink>
        <button
          type="button"
          onClick={() => {
            logout();
            navigate('/login', { replace: true });
          }}
          className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-[12px] font-medium text-amber-300 hover:bg-amber-400/15 hover:text-amber-200 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
