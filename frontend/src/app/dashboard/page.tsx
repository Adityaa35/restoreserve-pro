'use client';
import { useState } from 'react';
import {
  CalendarDays, Users, UtensilsCrossed, TrendingUp,
  ArrowRight, Clock, Star, Plus, MoreHorizontal,
  ChevronUp, Zap
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Stat from '@/components/ui/Stat';
import Card, { CardHeader, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Avatar from '@/components/ui/Avatar';
import { BookingStatusBadge } from '@/components/shared/StatusBadge';
import RevenueChart from '@/components/charts/RevenueChart';
import { mockStats, mockBookings, mockRestaurants, mockActivityFeed } from '@/data/mockData';
import { formatDate, formatTime, formatCurrency, timeAgo } from '@/lib/utils';

export default function DashboardPage() {
  const [period] = useState('This month');

  return (
    <>
      <Navbar title="Dashboard" subtitle={`${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}`} />

      <main className="flex-1 p-6 space-y-6 bg-slate-50/50 min-h-screen">

        {/* Header */}
        <div className="flex items-start justify-between animate-fade-up">
          <div>
            <h1 className="text-xl font-black text-slate-900 mb-0.5">Good evening 👋</h1>
            <p className="text-sm text-slate-400">Here's what's happening across your restaurants</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" leftIcon={<CalendarDays className="w-3.5 h-3.5" />}>
              {period}
            </Button>
            <Button size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />}>
              New Booking
            </Button>
          </div>
        </div>

        {/* Announcement Banner */}
        <div className="relative overflow-hidden gradient-brand rounded-2xl p-4 flex items-center gap-4 shadow-brand animate-fade-up" style={{ animationDelay: '0.05s' }}>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-white/5" />
          <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
            <Zap className="w-4.5 h-4.5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-white">New feature: AI-powered demand forecasting</p>
            <p className="text-xs text-white/70">Predict peak hours and optimize table availability automatically</p>
          </div>
          <Button variant="white" size="xs" className="shrink-0" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
            Try it now
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {[
            { label: 'Total Bookings', value: mockStats.totalBookings.toLocaleString(), change: 12.5, label2: 'vs last month', icon: <CalendarDays className="w-4.5 h-4.5" />, bg: 'bg-indigo-50 text-indigo-600', delay: 0.1 },
            { label: 'Restaurants', value: mockStats.totalRestaurants, change: 8.2, label2: 'vs last month', icon: <UtensilsCrossed className="w-4.5 h-4.5" />, bg: 'bg-emerald-50 text-emerald-600', delay: 0.15 },
            { label: 'Platform Users', value: mockStats.totalUsers.toLocaleString(), change: 15.3, label2: 'vs last month', icon: <Users className="w-4.5 h-4.5" />, bg: 'bg-violet-50 text-violet-600', delay: 0.2 },
            { label: 'Monthly Revenue', value: formatCurrency(98000), change: 22.1, label2: 'vs last month', icon: <TrendingUp className="w-4.5 h-4.5" />, bg: 'bg-amber-50 text-amber-600', delay: 0.25 },
          ].map((s) => (
            <div key={s.label} className="animate-fade-up" style={{ animationDelay: `${s.delay}s` }}>
              <Stat label={s.label} value={s.value} change={s.change} changeLabel={s.label2} icon={s.icon} iconBg={s.bg} />
            </div>
          ))}
        </div>

        {/* Main Charts Row */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

          {/* Revenue Chart */}
          <div className="xl:col-span-2 card animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <div className="p-5 pb-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Revenue & Bookings</h3>
                <p className="text-xs text-slate-400 mt-0.5">12-month performance overview</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-4 text-xs">
                  <span className="flex items-center gap-1.5 text-slate-500"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500 shrink-0" />Revenue</span>
                  <span className="flex items-center gap-1.5 text-slate-500"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />Bookings</span>
                </div>
                <button className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors">
                  <MoreHorizontal className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>

            <div className="px-1 pb-2 pt-4">
              {/* Revenue summary pills */}
              <div className="flex items-center gap-3 px-5 mb-4">
                <div className="flex items-center gap-2 bg-indigo-50 rounded-xl px-3 py-2">
                  <span className="text-xl font-black text-indigo-700">{formatCurrency(747000)}</span>
                  <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <ChevronUp className="w-3 h-3" />22.1%
                  </div>
                </div>
              </div>
              <RevenueChart />
            </div>
          </div>

          {/* Booking breakdown */}
          <div className="card animate-fade-up" style={{ animationDelay: '0.35s' }}>
            <div className="p-5 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">Status Breakdown</h3>
              <p className="text-xs text-slate-400 mt-0.5">Current period distribution</p>
            </div>
            <div className="p-5 space-y-4">
              {Object.entries(mockStats.bookingsByStatus).map(([status, count]) => {
                const total = Object.values(mockStats.bookingsByStatus).reduce((a, b) => a + b, 0);
                const pct = Math.round((count / total) * 100);
                const config: Record<string, { color: string; bg: string }> = {
                  confirmed: { color: 'bg-indigo-500', bg: 'bg-indigo-50' },
                  completed: { color: 'bg-emerald-500', bg: 'bg-emerald-50' },
                  pending: { color: 'bg-amber-400', bg: 'bg-amber-50' },
                  cancelled: { color: 'bg-red-400', bg: 'bg-red-50' },
                  no_show: { color: 'bg-slate-300', bg: 'bg-slate-50' },
                };
                const { color, bg } = config[status] || { color: 'bg-slate-300', bg: 'bg-slate-50' };
                return (
                  <div key={status}>
                    <div className="flex justify-between items-center mb-1.5">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${color}`} />
                        <span className="text-xs font-semibold text-slate-600 capitalize">{status.replace('_', ' ')}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-800 tabular-nums">{count}</span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${bg} ${color.replace('bg-', 'text-')}`}>{pct}%</span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${color} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick metric */}
            <div className="mx-5 mb-5 p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-xs text-slate-400 font-medium mb-1">Completion rate</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-slate-900">82.4%</span>
                <span className="text-xs text-emerald-600 font-bold">↑ +3.2%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

          {/* Recent Bookings */}
          <div className="xl:col-span-2 card animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Recent Bookings</h3>
                <p className="text-xs text-slate-400">Latest reservation activity</p>
              </div>
              <Button variant="ghost" size="xs" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>View all</Button>
            </div>
            <div className="divide-y divide-slate-50">
              {mockBookings.map((booking, i) => (
                <div key={booking._id} className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50/80 transition-colors group/row">
                  <Avatar name={booking.guestInfo.name} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">{booking.guestInfo.name}</p>
                    <p className="text-xs text-slate-400">{formatDate(booking.date)} · {formatTime(booking.startTime)} · {booking.guestCount} guests</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <BookingStatusBadge status={booking.status} />
                    <p className="text-[10px] text-slate-300 mt-1 font-mono">{booking.bookingReference}</p>
                  </div>
                  <button className="w-7 h-7 rounded-lg hover:bg-slate-200 items-center justify-center transition-colors hidden group-hover/row:flex">
                    <MoreHorizontal className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Activity + Quick Stats */}
          <div className="space-y-4 animate-fade-up" style={{ animationDelay: '0.45s' }}>
            {/* Top Restaurants */}
            <div className="card">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">Top Restaurants</h3>
                <Button variant="ghost" size="xs">See all</Button>
              </div>
              <div className="p-3 space-y-1">
                {mockRestaurants.map((r, i) => (
                  <div key={r.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group/r">
                    <div className="w-7 h-7 rounded-lg gradient-brand flex items-center justify-center text-white text-xs font-bold shrink-0">
                      #{i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-800 truncate">{r.name}</p>
                      <p className="text-[10px] text-slate-400">{r.address.city}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span className="text-xs font-bold text-slate-700">{r.averageRating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Feed */}
            <div className="card">
              <div className="px-5 py-4 border-b border-slate-100">
                <h3 className="text-sm font-bold text-slate-900">Live Activity</h3>
              </div>
              <div className="p-4 space-y-3.5">
                {mockActivityFeed.slice(0, 4).map((item) => (
                  <div key={item.id} className="flex gap-3 items-start">
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                      item.type === 'booking' ? 'bg-indigo-50 text-indigo-500' :
                      item.type === 'restaurant' ? 'bg-emerald-50 text-emerald-500' :
                      'bg-violet-50 text-violet-500'
                    }`}>
                      <CalendarDays className="w-3 h-3" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-700 leading-relaxed">{item.message}</p>
                      <div className="flex items-center gap-1 mt-0.5 text-[10px] text-slate-400">
                        <Clock className="w-3 h-3" />{item.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}