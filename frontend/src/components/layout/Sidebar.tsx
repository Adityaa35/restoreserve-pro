'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAppSelector } from '@/store';
import Avatar from '@/components/ui/Avatar';
import {
  LayoutDashboard, CalendarDays, UtensilsCrossed, Users,
  BarChart3, Settings, LogOut, ChevronRight,
  Shield, Store, Bell, Sparkles, HelpCircle
} from 'lucide-react';

interface NavItem { label: string; href: string; icon: React.ReactNode; badge?: string; }

const ownerNav: NavItem[] = [
  { label: 'Overview', href: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: 'Bookings', href: '/dashboard/bookings', icon: <CalendarDays className="w-4 h-4" />, badge: '12' },
  { label: 'Restaurants', href: '/dashboard/restaurants', icon: <Store className="w-4 h-4" /> },
  { label: 'Analytics', href: '/dashboard/analytics', icon: <BarChart3 className="w-4 h-4" /> },
  { label: 'Customers', href: '/dashboard/customers', icon: <Users className="w-4 h-4" /> },
  { label: 'Notifications', href: '/dashboard/notifications', icon: <Bell className="w-4 h-4" />, badge: '3' },
  { label: 'Settings', href: '/dashboard/settings', icon: <Settings className="w-4 h-4" /> },
];

const adminNav: NavItem[] = [
  { label: 'Overview', href: '/admin', icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: 'Bookings', href: '/admin/bookings', icon: <CalendarDays className="w-4 h-4" /> },
  { label: 'Restaurants', href: '/admin/restaurants', icon: <UtensilsCrossed className="w-4 h-4" /> },
  { label: 'Users', href: '/admin/users', icon: <Users className="w-4 h-4" /> },
  { label: 'Analytics', href: '/admin/analytics', icon: <BarChart3 className="w-4 h-4" /> },
  { label: 'Settings', href: '/admin/settings', icon: <Settings className="w-4 h-4" /> },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useAppSelector((s) => s.auth);
  const nav = user?.role === 'admin' ? adminNav : ownerNav;

  return (
    <aside className="w-64 shrink-0 h-screen sticky top-0 flex flex-col bg-white border-r border-slate-100 overflow-y-auto">

      {/* Logo */}
      <div className="px-5 py-5 border-b border-slate-100">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center shadow-brand shrink-0 transition-transform duration-300 group-hover:scale-105">
            <UtensilsCrossed className="w-4.5 h-4.5 text-white" />
          </div>
          <div>
            <span className="text-sm font-bold text-slate-900 block leading-tight">RestoReserve</span>
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Pro Platform</span>
          </div>
        </Link>
      </div>

      {/* Role Tag */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-indigo-50 border border-indigo-100">
          <Shield className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
          <span className="text-xs font-semibold text-indigo-600 capitalize">{user?.role || 'User'} Panel</span>
          <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 space-y-0.5">
        {nav.map((item) => {
          const exact = item.href === '/dashboard' || item.href === '/admin';
          const isActive = exact ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href}
              className={cn('nav-item group/item', isActive && 'nav-item-active')}>
              <span className={cn('transition-transform duration-200 group-hover/item:scale-110', isActive && 'text-indigo-600')}>
                {item.icon}
              </span>
              <span className="flex-1 text-sm">{item.label}</span>
              {item.badge && (
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-bold">
                  {item.badge}
                </span>
              )}
              {isActive && <ChevronRight className="w-3.5 h-3.5 text-indigo-400 shrink-0" />}
            </Link>
          );
        })}
      </nav>

      {/* Upgrade Banner */}
      <div className="mx-3 mb-3">
        <div className="relative overflow-hidden rounded-2xl gradient-brand p-4">
          <div className="absolute top-0 right-0 w-20 h-20 rounded-full bg-white/10 -mr-6 -mt-6" />
          <Sparkles className="w-5 h-5 text-white/80 mb-2" />
          <p className="text-xs font-bold text-white mb-0.5">Upgrade to Enterprise</p>
          <p className="text-[10px] text-white/70 mb-3">Unlock advanced analytics & white-label</p>
          <div className="inline-flex items-center gap-1 bg-white/20 hover:bg-white/30 transition-colors px-3 py-1.5 rounded-lg text-xs text-white font-semibold cursor-pointer">
            Learn more <ChevronRight className="w-3 h-3" />
          </div>
        </div>
      </div>

      {/* Bottom Links */}
      <div className="px-3 pb-2 space-y-0.5 border-t border-slate-100 pt-2">
        <Link href="#" className="nav-item">
          <HelpCircle className="w-4 h-4" /><span>Help & Support</span>
        </Link>
        <button className="nav-item w-full text-left text-red-500 hover:bg-red-50 hover:text-red-600">
          <LogOut className="w-4 h-4" /><span>Sign out</span>
        </button>
      </div>

      {/* User Profile */}
      {user && (
        <div className="p-3 border-t border-slate-100">
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
            <Avatar name={`${user.firstName} ${user.lastName}`} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-800 truncate">{user.firstName} {user.lastName}</p>
              <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
          </div>
        </div>
      )}
    </aside>
  );
}