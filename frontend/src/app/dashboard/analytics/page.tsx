'use client';
import { TrendingUp, TrendingDown, CalendarDays, Users, DollarSign, BarChart3 } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import PageHeader from '@/components/layout/PageHeader';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { mockRevenueData } from '@/data/mockData';
import { formatCurrency } from '@/lib/utils';

const pieData = [
  { name: 'Confirmed', value: 189, color: '#10b981' },
  { name: 'Completed', value: 1204, color: '#3b82f6' },
  { name: 'Pending', value: 45, color: '#f59e0b' },
  { name: 'Cancelled', value: 28, color: '#ef4444' },
];

const weeklyData = [
  { day: 'Mon', bookings: 42, revenue: 8400 },
  { day: 'Tue', bookings: 38, revenue: 7600 },
  { day: 'Wed', bookings: 55, revenue: 11000 },
  { day: 'Thu', bookings: 47, revenue: 9400 },
  { day: 'Fri', bookings: 78, revenue: 15600 },
  { day: 'Sat', bookings: 92, revenue: 18400 },
  { day: 'Sun', bookings: 64, revenue: 12800 },
];

export default function AnalyticsPage() {
  return (
    <>
      <Navbar title="Analytics" />
      <main className="flex-1 p-6 animate-fade-in">
        <PageHeader title="Analytics" subtitle="Platform performance insights"
          actions={
            <div className="flex gap-2">
              {['7D', '30D', '90D', '1Y'].map((p) => (
                <Button key={p} variant={p === '30D' ? 'primary' : 'outline'} size="xs">{p}</Button>
              ))}
            </div>
          }
        />

        {/* KPI Row */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Revenue', value: formatCurrency(747000), change: '+22.1%', up: true, icon: <DollarSign className="w-4 h-4" /> },
            { label: 'Total Bookings', value: '18,293', change: '+12.5%', up: true, icon: <CalendarDays className="w-4 h-4" /> },
            { label: 'Avg. Per Booking', value: formatCurrency(408), change: '+8.3%', up: true, icon: <TrendingUp className="w-4 h-4" /> },
            { label: 'Cancellation Rate', value: '1.5%', change: '-0.4%', up: false, icon: <TrendingDown className="w-4 h-4" /> },
          ].map((kpi) => (
            <Card key={kpi.label} className="flex items-start justify-between">
              <div>
                <p className="text-xs text-surface-500 font-medium mb-1">{kpi.label}</p>
                <p className="text-xl font-bold text-surface-900 tabular-nums">{kpi.value}</p>
                <span className={`text-xs font-medium ${kpi.up ? 'text-emerald-600' : 'text-red-500'}`}>{kpi.change}</span>
              </div>
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${kpi.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
                {kpi.icon}
              </div>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-4">
          {/* Bar Chart */}
          <Card padding="none">
            <div className="p-5 border-b border-surface-100">
              <h3 className="text-sm font-semibold text-surface-900">Weekly Performance</h3>
              <p className="text-xs text-surface-500 mt-0.5">Bookings per day this week</p>
            </div>
            <div className="p-5">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={weeklyData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(0,0,0,0.08)', fontSize: 12 }} />
                  <Bar dataKey="bookings" fill="#6172f3" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Pie Chart */}
          <Card padding="none">
            <div className="p-5 border-b border-surface-100">
              <h3 className="text-sm font-semibold text-surface-900">Booking Distribution</h3>
              <p className="text-xs text-surface-500 mt-0.5">Status breakdown this month</p>
            </div>
            <div className="p-5 flex items-center gap-6">
              <ResponsiveContainer width={180} height={180}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                    {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2.5 flex-1">
                {pieData.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                      <span className="text-xs text-surface-600">{item.name}</span>
                    </div>
                    <span className="text-xs font-semibold text-surface-800 tabular-nums">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Monthly Trend */}
        <Card padding="none">
          <div className="p-5 border-b border-surface-100">
            <h3 className="text-sm font-semibold text-surface-900">Monthly Revenue Trend</h3>
          </div>
          <div className="p-5">
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={mockRevenueData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
               <Tooltip
  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: 12 }}
  formatter={(value) => [formatCurrency(Number(value ?? 0)), 'Revenue']}
/>
                <Line type="monotone" dataKey="revenue" stroke="#6172f3" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: '#6172f3', stroke: '#fff', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </main>
    </>
  );
}