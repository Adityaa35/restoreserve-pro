'use client';
import { useState, useRef, useEffect } from 'react';
import { Bell, Search, ChevronDown, Settings, LogOut, User, Sparkles } from 'lucide-react';
import { useAppSelector } from '@/store';
import Avatar from '@/components/ui/Avatar';
import { cn } from '@/lib/utils';

interface NavbarProps { title?: string; subtitle?: string; }

export default function Navbar({ title, subtitle }: NavbarProps) {
  const { user } = useAppSelector((s) => s.auth);
  const [searchFocused, setSearchFocused] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <header className="h-14 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-6 flex items-center gap-4 sticky top-0 z-30">
      <div className="flex-1 min-w-0">
        {title && (
          <div className="animate-fade-in">
            <h1 className="text-sm font-bold text-slate-900">{title}</h1>
            {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
          </div>
        )}
      </div>

      {/* Search */}
      <div className={cn(
        'flex items-center gap-2 h-9 px-3.5 rounded-xl border transition-all duration-300 cursor-text',
        searchFocused
          ? 'w-80 border-indigo-300 bg-white shadow-glow'
          : 'w-56 border-slate-200 bg-slate-50 hover:border-slate-300'
      )}>
        <Search className={cn('w-3.5 h-3.5 shrink-0 transition-colors', searchFocused ? 'text-indigo-500' : 'text-slate-400')} />
        <input
          placeholder="Search anything..."
          className="bg-transparent text-xs text-slate-700 placeholder:text-slate-400 outline-none w-full"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
        {!searchFocused && (
          <kbd className="flex items-center gap-0.5 h-5 px-1.5 bg-white border border-slate-200 rounded-md text-[10px] text-slate-400 font-mono shadow-sm">
            ⌘K
          </kbd>
        )}
      </div>

      {/* Notifications */}
      <button className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 transition-colors group">
        <Bell className="w-4 h-4 text-slate-500 group-hover:text-slate-700 transition-colors" />
        <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full ring-2 ring-white animate-pulse" />
      </button>

      {/* Profile Dropdown */}
      {user && (
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2.5 h-9 pl-1 pr-3 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <Avatar name={`${user.firstName} ${user.lastName}`} size="sm" />
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-slate-800 leading-tight">{user.firstName}</p>
              <p className="text-[10px] text-slate-400 capitalize">{user.role}</p>
            </div>
            <ChevronDown className={cn('w-3.5 h-3.5 text-slate-400 transition-transform duration-200', profileOpen && 'rotate-180')} />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-60 bg-white rounded-2xl border border-slate-200 shadow-float overflow-hidden animate-fade-up z-50">
              {/* Header */}
              <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
                <p className="text-sm font-bold text-slate-800">{user.firstName} {user.lastName}</p>
                <p className="text-xs text-slate-500">{user.email}</p>
              </div>
              {/* Menu */}
              <div className="p-1.5">
                {[
                  { icon: <User className="w-4 h-4" />, label: 'Your Profile', href: '/dashboard/profile' },
                  { icon: <Settings className="w-4 h-4" />, label: 'Settings', href: '/dashboard/settings' },
                  { icon: <Sparkles className="w-4 h-4" />, label: 'Upgrade Plan', href: '/pricing' },
                ].map((item) => (
                  <a key={item.label} href={item.href}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors">
                    <span className="text-slate-400">{item.icon}</span>
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="p-1.5 border-t border-slate-100">
                <button className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-red-500 hover:bg-red-50 w-full transition-colors">
                  <LogOut className="w-4 h-4" />Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
}