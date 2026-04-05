'use client';
import { Users, UtensilsCrossed, CalendarDays, TrendingUp, AlertTriangle, CheckCircle2, Clock, ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import PageHeader from '@/components/layout/PageHeader';
import Stat from '@/components/ui/Stat';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Avatar from '@/components/ui/Avatar';
import { BookingStatusBadge, RestaurantStatusBadge } from '@/components/shared/StatusBadge';
import RevenueChart from '@/components/charts/RevenueChart';
import { mockStats, mockBookings, mockRestaurants, mockUsers } from '@/data/mockData';
import { formatDate, formatCurrency, timeAgo } from '@/lib/utils';

export default function AdminDashboard() {
  return (
    <>
      <Navbar title="Admin Panel" subtitle="Platform overview and controls" />
      <main className="flex-1 p-6 space-y-6 animate-fade-in">
        <PageHeader title="Admin Dashboard" subtitle="Full platform visibility and control"
          actions={
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Export Report</Button>
              <Button size="sm">Platform Settings</Button>
            </div>
          }
        />

        {/* Alerts */}
        <div className="flex items-start gap-3 px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-amber-800">Pending restaurant approvals</p>
            <p className="text-xs text-amber-600">3 new restaurant registrations are awaiting review and approval.</p>
          </div>
          <Button variant="outline" size="xs" className="ml-auto shrink-0 border-amber-300 text-amber-700 hover:bg-amber-100">Review</Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <Stat label="Platform Users" value={mockStats.totalUsers.toLocaleString()} change={15.3} changeLabel="this month" icon={<Users className="w-5 h-5" />} iconColor="bg-purple-50 text-purple-600" />
          <Stat label="Active Restaurants" value={mockStats.totalRestaurants} change={8.2} changeLabel="this month" icon={<UtensilsCrossed className="w-5 h-5" />} iconColor="bg-emerald-50 text-emerald-600" />
          <Stat label="Total Bookings" value={mockStats.totalBookings.toLocaleString()} change={12.5} changeLabel="this month" icon={<CalendarDays className="w-5 h-5" />} iconColor="bg-brand-50 text-brand-600" />
          <Stat label="Platform Revenue" value={formatCurrency(98000)} change={22.1} changeLabel="this month" icon={<TrendingUp className="w-5 h-5" />} iconColor="bg-amber-50 text-amber-600" />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <Card className="xl:col-span-2" padding="none">
            <div className="p-5 border-b border-surface-100">
              <h3 className="text-sm font-semibold text-surface-900">Platform Revenue Overview</h3>
              <p className="text-xs text-surface-500 mt-0.5">All restaurants combined — 2026</p>
            </div>
            <div className="p-5"><RevenueChart /></div>
          </Card>

          {/* Quick Actions */}
          <Card padding="none">
            <div className="p-5 border-b border-surface-100">
              <h3 className="text-sm font-semibold text-surface-900">Quick Actions</h3>
            </div>
            <div className="p-4 space-y-2">
              {[
                { label: 'Review pending restaurants', icon: <UtensilsCrossed className="w-4 h-4" />, color: 'text-brand-600 bg-brand-50', badge: '3' },
                { label: 'Handle flagged bookings', icon: <CalendarDays className="w-4 h-4" />, color: 'text-amber-600 bg-amber-50', badge: '7' },
                { label: 'Manage user accounts', icon: <Users className="w-4 h-4" />, color: 'text-purple-600 bg-purple-50', badge: '' },
                { label: 'View platform analytics', icon: <TrendingUp className="w-4 h-4" />, color: 'text-emerald-600 bg-emerald-50', badge: '' },
              ].map((action) => (
                <button key={action.label} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-surface-50 transition-colors text-left group">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${action.color}`}>{action.icon}</div>
                  <span className="text-sm font-medium text-surface-700 flex-1 group-hover:text-surface-900 transition-colors">{action.label}</span>
                  {action.badge && <span className="w-5 h-5 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0">{action.badge}</span>}
                  <ArrowRight className="w-3.5 h-3.5 text-surface-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {/* Recent Users */}
          <Card padding="none">
            <div className="px-5 py-4 border-b border-surface-100 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-surface-900">Recent Users</h3>
              <Button variant="ghost" size="xs" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>View all</Button>
            </div>
            <div className="divide-y divide-surface-100">
              {mockUsers.map((user) => (
                <div key={user._id} className="flex items-center gap-3 px-5 py-3 hover:bg-surface-50 transition-colors">
                  <Avatar name={user.fullName} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-surface-800">{user.fullName}</p>
                    <p className="text-xs text-surface-500">{user.email}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${user.role === 'owner' ? 'bg-brand-50 text-brand-700' : 'bg-surface-100 text-surface-600'}`}>{user.role}</span>
                    <p className="text-[10px] text-surface-400 mt-1">{timeAgo(user.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Platform Restaurants */}
          <Card padding="none">
            <div className="px-5 py-4 border-b border-surface-100 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-surface-900">Restaurants</h3>
              <Button variant="ghost" size="xs" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>View all</Button>
            </div>
            <div className="divide-y divide-surface-100">
              {mockRestaurants.map((r) => (
                <div key={r.id} className="flex items-center gap-3 px-5 py-3 hover:bg-surface-50 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center shrink-0">
                    <UtensilsCrossed className="w-4 h-4 text-brand-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-surface-800">{r.name}</p>
                    <p className="text-xs text-surface-500">{r.address.city} · {r.cuisine.join(', ')}</p>
                  </div>
                  <div className="shrink-0 flex items-center gap-2">
                    <RestaurantStatusBadge status={r.status} />
                    <Button variant="ghost" size="xs">Manage</Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </>
  );
}