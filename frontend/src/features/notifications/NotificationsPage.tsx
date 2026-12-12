import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, ArrowUpRight, Bell, Check, CheckCheck, RefreshCw, Trash2 } from 'lucide-react';
import type { NotificationCategory, NotificationItem } from './Notifications.types';
import { MOCK_NOTIFICATIONS } from './Notifications.mock';
import { getCategoryCardStyles } from './Notifications.utils';

export function NotificationsPage() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | 'unread'>('all');
  const [categoryFilter, setCategoryFilter] = useState<'All' | NotificationCategory>('All');

  async function loadNotifications() {
    setIsLoading(true);
    setLoadError('');

    try {
      // Replace with GET /notifications
      await new Promise((resolve) => window.setTimeout(resolve, 200));
      setNotifications(MOCK_NOTIFICATIONS);
    } catch {
      setLoadError('Failed to load notifications. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function init() {
      setIsLoading(true);
      setLoadError('');

      try {
        // Replace with GET /notifications
        await new Promise((resolve) => window.setTimeout(resolve, 200));
        if (!active) return;
        setNotifications(MOCK_NOTIFICATIONS);
      } catch {
        if (!active) return;
        setLoadError('Failed to load notifications. Please try again.');
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    init();
    return () => {
      active = false;
    };
  }, []);

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.read).length,
    [notifications]
  );

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      if (statusFilter === 'unread' && item.read) return false;
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      return true;
    });
  }, [notifications, statusFilter, categoryFilter]);

  function handleMarkAsRead(id: string) {
    // Replace with PATCH /notifications/:id/read
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  }

  function handleMarkAllAsRead() {
    // Replace with POST /notifications/read-all
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  }

  function handleDeleteNotification(id: string) {
    // Replace with DELETE /notifications/:id
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Main Content Area on Clean White Canvas */}
      <div className="min-h-screen flex flex-col min-w-0 bg-white">
        {/* Top Bar */}
        <header className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500 font-medium">Account / Notifications</p>
            <h1 className="text-xl font-bold text-[#08172c] tracking-tight">Notifications</h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-amber-950 text-xs font-semibold">
              <Bell className="w-3.5 h-3.5 text-amber-700" />
              <span>{unreadCount} Unread</span>
            </span>

            <button
              type="button"
              onClick={loadNotifications}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={handleMarkAllAsRead}
              disabled={unreadCount === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#08172c] hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-semibold transition cursor-pointer"
            >
              <CheckCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>Mark All Read</span>
            </button>
          </div>
        </header>

        <main className="p-6 space-y-5 max-w-5xl w-full mx-auto bg-white">
          {/* Summary & Filter Bar */}
          <div className="rounded-2xl bg-gradient-to-r from-[#08172c] via-[#10294c] to-[#193b6b] text-white p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-lg font-bold">Academic &amp; Project Alerts</h2>
              <p className="text-xs sm:text-sm text-slate-200">
                Track registration reminders, team invitations, and academic snapshot updates.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`px-3.5 py-1.5 rounded-xl font-semibold transition cursor-pointer ${
                  statusFilter === 'all'
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                All ({notifications.length})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('unread')}
                className={`px-3.5 py-1.5 rounded-xl font-semibold transition cursor-pointer ${
                  statusFilter === 'unread'
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                Unread ({unreadCount})
              </button>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'Academic', 'Project', 'System'] as const).map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    active
                      ? 'bg-[#08172c] text-white border-[#08172c]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* States: Loading / Error / Empty / List */}
          {isLoading ? (
            <div className="space-y-3">
              <div className="h-24 bg-slate-100 rounded-2xl animate-pulse" />
              <div className="h-24 bg-slate-100 rounded-2xl animate-pulse" />
              <div className="h-24 bg-slate-100 rounded-2xl animate-pulse" />
            </div>
          ) : loadError ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-900 space-y-3">
              <div className="flex items-center gap-2 font-bold">
                <AlertTriangle className="w-5 h-5 text-rose-700" />
                <span>Unable to Load Notifications</span>
              </div>
              <p className="text-sm">{loadError}</p>
              <button
                type="button"
                onClick={loadNotifications}
                className="px-4 py-2 rounded-xl bg-rose-700 text-white text-xs font-semibold hover:bg-rose-800 transition cursor-pointer"
              >
                Retry
              </button>
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-8 text-center space-y-2">
              <Bell className="w-8 h-8 text-slate-400 mx-auto" />
              <h3 className="text-sm font-bold text-[#08172c]">No Matching Notifications</h3>
              <p className="text-xs text-slate-500">
                There are no notifications under the selected filter right now.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredNotifications.map((item) => {
                const styles = getCategoryCardStyles(item.category, item.read);
                return (
                  <article
                    key={item.id}
                    className={`rounded-2xl border ${styles.border} ${styles.bg} p-5 shadow-2xs transition flex flex-col sm:flex-row sm:items-start justify-between gap-4`}
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${styles.badge}`}
                        >
                          {item.category}
                        </span>

                        {!item.read ? (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
                            Unread
                          </span>
                        ) : (
                          <span className="text-[11px] font-medium text-slate-500">Read</span>
                        )}

                        <span className="text-xs text-slate-500">{item.timestamp}</span>
                      </div>

                      <h3 className="text-base font-bold text-[#08172c]">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {item.message}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {item.targetRoute && (
                        <button
                          type="button"
                          onClick={() => {
                            handleMarkAsRead(item.id);
                            navigate(item.targetRoute!);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#08172c] hover:bg-slate-800 text-white text-xs font-semibold transition cursor-pointer"
                        >
                          <span>{item.actionLabel || 'Open'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
                        </button>
                      )}

                      {!item.read && (
                        <button
                          type="button"
                          onClick={() => handleMarkAsRead(item.id)}
                          aria-label="Mark notification as read"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold transition cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Read</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleDeleteNotification(item.id)}
                        aria-label="Delete notification"
                        className="p-2 rounded-xl bg-white hover:bg-rose-50 text-slate-500 hover:text-rose-700 border border-slate-200 hover:border-rose-200 transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default NotificationsPage;