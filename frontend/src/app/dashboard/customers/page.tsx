'use client';
import { useState } from 'react';
import { Search, Filter, Users, Mail, Phone, Calendar, Star, MoreHorizontal, UserPlus } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Button from '@/components/ui/Button';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import { mockUsers, mockBookings } from '@/data/mockData';
import { formatDate, timeAgo } from '@/lib/utils';

export default function CustomersPage() {
  const [search, setSearch] = useState('');

  const filtered = mockUsers.filter((u) =>
    !search ||
    u.fullName.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar title="Customers" />
      <main className="flex-1 p-6 bg-slate-50/50 min-h-screen">

        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-xl font-black text-slate-900 mb-0.5">Customers</h1>
            <p className="text-sm text-slate-400">{mockUsers.length} registered customers</p>
          </div>
          <Button size="sm" leftIcon={<UserPlus className="w-3.5 h-3.5" />}>
            Add Customer
          </Button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Customers', value: '2,847', icon: <Users className="w-4 h-4" />, color: 'bg-indigo-50 text-indigo-600' },
            { label: 'New This Month', value: '89', icon: <UserPlus className="w-4 h-4" />, color: 'bg-emerald-50 text-emerald-600' },
            { label: 'Avg. Bookings', value: '3.4', icon: <Calendar className="w-4 h-4" />, color: 'bg-violet-50 text-violet-600' },
            { label: 'Satisfaction', value: '4.9★', icon: <Star className="w-4 h-4" />, color: 'bg-amber-50 text-amber-600' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl border border-slate-100 shadow-card p-4 flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${s.color}`}>{s.icon}</div>
              <div>
                <p className="text-xs text-slate-400 font-medium">{s.label}</p>
                <p className="text-lg font-black text-slate-900">{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-2 h-9 px-3.5 bg-white border border-slate-200 rounded-xl flex-1 max-w-sm shadow-sm">
            <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers..."
              className="bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none w-full"
            />
          </div>
          <Button variant="outline" size="sm" leftIcon={<Filter className="w-3.5 h-3.5" />}>Filter</Button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                {['Customer', 'Contact', 'Role', 'Total Bookings', 'Joined', 'Status', ''].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((user) => {
                const bookingCount = mockBookings.filter(
                  (b) => b.customerId === user._id || (typeof b.customerId === 'object' && (b.customerId as any)._id === user._id)
                ).length;
                return (
                  <tr key={user._id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar name={user.fullName} size="sm" />
                        <div>
                          <p className="text-sm font-semibold text-slate-800">{user.fullName}</p>
                          <p className="text-xs text-slate-400">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Mail className="w-3 h-3" />{user.email}
                        </div>
                        {user.phone && (
                          <div className="flex items-center gap-1.5 text-xs text-slate-500">
                            <Phone className="w-3 h-3" />{user.phone}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant={user.role === 'owner' ? 'purple' : 'default'} className="capitalize">
                        {user.role}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-sm font-semibold text-slate-700">{bookingCount}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-sm text-slate-500">{formatDate(user.createdAt)}</span>
                      <p className="text-xs text-slate-400">{timeAgo(user.createdAt)}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge variant={user.isActive ? 'success' : 'danger'} dot>
                        {user.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5">
                      <button className="w-7 h-7 rounded-lg hover:bg-slate-200 items-center justify-center transition-colors hidden group-hover:flex">
                        <MoreHorizontal className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
                <Users className="w-5 h-5 text-slate-400" />
              </div>
              <p className="text-sm font-semibold text-slate-700 mb-1">No customers found</p>
              <p className="text-xs text-slate-400">Try adjusting your search criteria</p>
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100">
            <p className="text-xs text-slate-400">
              Showing <span className="font-semibold text-slate-600">{filtered.length}</span> of <span className="font-semibold text-slate-600">{mockUsers.length}</span> customers
            </p>
            <div className="flex items-center gap-1">
              <button className="w-7 h-7 flex items-center justify-center rounded-lg text-xs font-semibold bg-indigo-600 text-white">1</button>
              <button className="w-7 h-7 flex items-center justify-center rounded-lg text-xs font-medium text-slate-500 hover:bg-slate-100 transition-colors">2</button>
              <button className="w-7 h-7 flex items-center justify-center rounded-lg text-xs font-medium text-slate-500 hover:bg-slate-100 transition-colors">3</button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}