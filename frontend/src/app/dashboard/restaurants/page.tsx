'use client';
import { useState } from 'react';
import { Plus, Search, MapPin, Star, Users, UtensilsCrossed } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import PageHeader from '@/components/layout/PageHeader';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { RestaurantStatusBadge } from '@/components/shared/StatusBadge';
import { mockRestaurants } from '@/data/mockData';

export default function RestaurantsPage() {
  const [view, setView] = useState<'grid' | 'list'>('grid');

  return (
    <>
      <Navbar title="Restaurants" />
      <main className="flex-1 p-6 animate-fade-in">
        <PageHeader
          title="Restaurants"
          subtitle={`${mockRestaurants.length} restaurants on platform`}
          actions={<Button size="sm" leftIcon={<Plus className="w-4 h-4" />}>Add Restaurant</Button>}
        />

        {/* Search + View Toggle */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex items-center gap-2 h-9 px-3 bg-white border border-surface-200 rounded-lg flex-1 max-w-sm">
            <Search className="w-4 h-4 text-surface-400 shrink-0" />
            <input placeholder="Search restaurants..." className="bg-transparent text-sm text-surface-700 placeholder:text-surface-400 outline-none w-full" />
          </div>
          <div className="flex bg-surface-100 rounded-lg p-1 gap-1">
            <button onClick={() => setView('grid')} className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${view === 'grid' ? 'bg-white shadow-soft text-surface-900' : 'text-surface-500'}`}>Grid</button>
            <button onClick={() => setView('list')} className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${view === 'list' ? 'bg-white shadow-soft text-surface-900' : 'text-surface-500'}`}>List</button>
          </div>
        </div>

        {/* Restaurant Grid */}
        <div className={view === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4' : 'space-y-3'}>
          {mockRestaurants.map((r) => (
            <Card key={r.id} hover padding="none" className="overflow-hidden">
              {/* Cover */}
              <div className="h-28 bg-gradient-to-br from-brand-100 via-brand-50 to-surface-50 flex items-center justify-center relative">
                <UtensilsCrossed className="w-10 h-10 text-brand-300" />
                <div className="absolute top-3 right-3">
                  <RestaurantStatusBadge status={r.status} />
                </div>
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-surface-700">
                  {r.priceRange}
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-sm font-semibold text-surface-900">{r.name}</h3>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-surface-400" />
                      <span className="text-xs text-surface-500">{r.address.city}, {r.address.state}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-semibold text-surface-800">{r.averageRating}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {r.cuisine.map((c) => (
                    <Badge key={c} variant="default" className="text-[10px]">{c}</Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-surface-500">
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    <span>{r.capacity} capacity</span>
                  </div>
                  <span>{r.totalReviews} reviews</span>
                </div>

                <div className="flex gap-2 mt-3 pt-3 border-t border-surface-100">
                  <Button variant="outline" size="xs" className="flex-1">View Details</Button>
                  <Button variant="primary" size="xs" className="flex-1">Manage</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </>
  );
}