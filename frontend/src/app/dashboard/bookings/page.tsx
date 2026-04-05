'use client';
import { useState } from 'react';
import { Search, Filter, Plus, CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Avatar from '@/components/ui/Avatar';
import { BookingStatusBadge } from '@/components/shared/StatusBadge';
import EmptyState from '@/components/shared/EmptyState';
import { mockBookings } from '@/data/mockData';
import { formatDate, formatTime } from '@/lib/utils';
import { BookingStatus } from '@/types';

const STATUS_FILTERS: { label: string; value: BookingStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Pending', value: 'pending' },
  { label: 'Completed', value: 'completed' },
  { label: 'Cancelled', value: 'cancelled' },
];

export default function BookingsPage() {
  const [activeFilter, setActiveFilter] = useState<BookingStatus | 'all'>('all');
  const [search, setSearch] = useState('');

  const filtered = mockBookings.filter((b) => {
    const matchStatus = activeFilter === 'all' || b.status === activeFilter;
    const matchSearch = !search || b.guestInfo.name.toLowerCase().includes(search.toLowerCase()) || b.bookingReference.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <>
      <Navbar title="Bookings" />
      <main className="flex-1 p-6 animate-fade-in">
        <PageHeader
          title="Bookings"
          subtitle={`${mockBookings.length} total reservations`}
          actions={
            <Button size="sm" leftIcon={<Plus className="w-4 h-4" />}>New Booking</Button>
          }
        />

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <div className="flex items-center gap-1 bg-surface-100 rounded-lg p-1">
            {STATUS_FILTERS.map((f) => (
              <button key={f.value} onClick={() => setActiveFilter(f.value)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-150 ${activeFilter === f.value ? 'bg-white text-surface-900 shadow-soft' : 'text-surface-500 hover:text-surface-700'}`}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 h-8 px-3 bg-white border border-surface-200 rounded-lg flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 text-surface-400 shrink-0" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search bookings..." className="bg-transparent text-xs text-surface-700 placeholder:text-surface-400 outline-none w-full" />
          </div>
          <Button variant="outline" size="sm" leftIcon={<Filter className="w-3.5 h-3.5" />}>Filters</Button>
        </div>

        {/* Table */}
        <Card padding="none">
          {filtered.length === 0 ? (
            <EmptyState icon={<CalendarDays className="w-6 h-6" />} title="No bookings found" description="Try adjusting your search or filter criteria" />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-surface-100">
                    {['Guest', 'Reference', 'Date & Time', 'Guests', 'Status', 'Actions'].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-100">
                  {filtered.map((booking) => (
                    <tr key={booking._id} className="hover:bg-surface-50 transition-colors group">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={booking.guestInfo.name} size="sm" />
                          <div>
                            <p className="text-sm font-medium text-surface-800">{booking.guestInfo.name}</p>
                            <p className="text-xs text-surface-500">{booking.guestInfo.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs font-mono text-surface-600 bg-surface-100 px-2 py-1 rounded-md">{booking.bookingReference}</span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm text-surface-700">{formatDate(booking.date)}</p>
                        <p className="text-xs text-surface-500">{formatTime(booking.startTime)} – {formatTime(booking.endTime)}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-surface-700">{booking.guestCount}</span>
                      </td>
                      <td className="px-4 py-3">
                        <BookingStatusBadge status={booking.status} />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="xs">View</Button>
                          {booking.status !== 'cancelled' && booking.status !== 'completed' && (
                            <Button variant="ghost" size="xs" className="text-red-500 hover:bg-red-50 hover:text-red-600">Cancel</Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {filtered.length > 0 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-surface-100">
              <p className="text-xs text-surface-500">Showing <span className="font-medium text-surface-700">{filtered.length}</span> of <span className="font-medium text-surface-700">{mockBookings.length}</span> bookings</p>
              <div className="flex items-center gap-1">
                <button className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-surface-100 transition-colors text-surface-500 disabled:opacity-40">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="w-7 h-7 flex items-center justify-center rounded-md bg-brand-600 text-white text-xs font-medium">1</button>
                <button className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-surface-100 transition-colors text-surface-500">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </Card>
      </main>
    </>
  );
}