'use client';
import { useState } from 'react';
import { Bell, Calendar, UtensilsCrossed, Users, CheckCircle2, X, Settings, Filter } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Button from '@/components/ui/Button';
import { timeAgo } from '@/lib/utils';
import { cn } from '@/lib/utils';

const NOTIFICATIONS = [
  { id: '1', type: 'booking', title: 'New booking confirmed', desc: 'James Wilson booked Table 4 at The Golden Fork for March 30 at 7:00 PM.', time: '2026-03-30T19:00:00Z', read: false },
  { id: '2', type: 'booking', title: 'Booking cancelled', desc: 'Emma Davis cancelled booking RRP-M2XK7-GH78. Reason: Change of plans.', time: '2026-03-30T17:30:00Z', read: false },
  { id: '3', type: 'restaurant', title: 'New restaurant registered', desc: 'Sakura Garden has completed onboarding and is now live on the platform.', time: '2026-03-30T14:00:00Z', read: false },
  { id: '4', type: 'user', title: 'New owner registration', desc: 'Sarah Chen registered as a restaurant owner and is pending verification.', time: '2026-03-30T11:00:00Z', read: true },
  { id: '5', type: 'booking', title: 'Booking completed', desc: 'Michael Torres\'s reservation at Sakura Garden has been marked as completed.', time: '2026-03-29T21:00:00Z', read: true },
  { id: '6', type: 'system', title: 'Platform update available', desc: 'RestoReserve Pro v2.1 is available with new AI demand forecasting features.', time: '2026-03-29T09:00:00Z', read: true },
  { id: '7', type: 'booking', title: 'Peak hour alert', desc: 'Your restaurants are fully booked this Saturday evening. Consider adding more time slots.', time: '2026-03-28T10:00:00Z', read: true },
  { id: '8', type: 'user', title: 'New customer milestone', desc: 'You just reached 2,800 registered customers on the platform!', time: '2026-03-27T15:00:00Z', read: true },
];

const TYPE_CONFIG: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
  booking: { icon: <Calendar className="w-4 h-4" />, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  restaurant: { icon: <UtensilsCrossed className="w-4 h-4" />, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  user: { icon: <Users className="w-4 h-4" />, color: 'text-violet-600', bg: 'bg-violet-50' },
  system: { icon: <Settings className="w-4 h-4" />, color: 'text-amber-600', bg: 'bg-amber-50' },
};

const FILTERS = ['All', 'Unread', 'Bookings', 'Restaurants', 'System'];

export default function NotificationsPage() {
  const [active, setActive] = useState('All');
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const filtered = notifications.filter((n) => {
    if (active === 'All') return true;
    if (active === 'Unread') return !n.read;
    if (active === 'Bookings') return n.type === 'booking';
    if (active === 'Restaurants') return n.type === 'restaurant';
    if (active === 'System') return n.type === 'system';
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const markRead = (id: string) => setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  const dismiss = (id: string) => setNotifications((prev) => prev.filter((n) => n.id !== id));

  return (
    <>
      <Navbar title="Notifications" />
      <main className="flex-1 p-6 bg-slate-50/50 min-h-screen">

        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-xl font-black text-slate-900 mb-0.5">Notifications</h1>
            <p className="text-sm text-slate-400">
              {unreadCount > 0 ? (
                <span><span className="font-semibold text-indigo-600">{unreadCount} unread</span> notifications</span>
              ) : 'All caught up!'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button variant="outline" size="sm" leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />} onClick={markAllRead}>
                Mark all read
              </Button>
            )}
            <Button variant="outline" size="sm" leftIcon={<Filter className="w-3.5 h-3.5" />}>
              Preferences
            </Button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1 w-fit mb-5 shadow-sm">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={cn(
                'px-4 py-1.5 text-xs font-semibold rounded-lg transition-all duration-150 relative',
                active === f ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
              )}
            >
              {f}
              {f === 'Unread' && unreadCount > 0 && (
                <span className={cn('ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full text-[10px] font-bold', active === f ? 'bg-white/25 text-white' : 'bg-indigo-100 text-indigo-600')}>
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Notification List */}
        <div className="space-y-2 max-w-3xl">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-card flex flex-col items-center justify-center py-16 text-center">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
                <Bell className="w-5 h-5 text-slate-400" />
              </div>
              <p className="text-sm font-semibold text-slate-700 mb-1">No notifications</p>
              <p className="text-xs text-slate-400">You're all caught up for this category</p>
            </div>
          ) : (
            filtered.map((notif) => {
              const config = TYPE_CONFIG[notif.type] || TYPE_CONFIG.system;
              return (
                <div
                  key={notif.id}
                  className={cn(
                    'group flex items-start gap-4 p-4 rounded-2xl border transition-all duration-200 hover:shadow-card',
                    notif.read
                      ? 'bg-white border-slate-100'
                      : 'bg-indigo-50/40 border-indigo-100 hover:border-indigo-200'
                  )}
                >
                  {/* Icon */}
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5', config.bg, config.color)}>
                    {config.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className={cn('text-sm font-bold', notif.read ? 'text-slate-700' : 'text-slate-900')}>
                        {notif.title}
                        {!notif.read && (
                          <span className="ml-2 inline-flex w-2 h-2 rounded-full bg-indigo-500 align-middle" />
                        )}
                      </p>
                      <span className="text-xs text-slate-400 shrink-0 font-medium">{timeAgo(notif.time)}</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-0.5 leading-relaxed">{notif.desc}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    {!notif.read && (
                      <button
                        onClick={() => markRead(notif.id)}
                        className="w-7 h-7 rounded-lg hover:bg-indigo-100 flex items-center justify-center transition-colors"
                        title="Mark as read"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500" />
                      </button>
                    )}
                    <button
                      onClick={() => dismiss(notif.id)}
                      className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center transition-colors"
                      title="Dismiss"
                    >
                      <X className="w-3.5 h-3.5 text-red-400" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>
    </>
  );
}