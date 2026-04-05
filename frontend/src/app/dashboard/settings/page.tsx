'use client';
import { useState } from 'react';
import { User, Lock, Bell, Palette, CreditCard, Shield } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import PageHeader from '@/components/layout/PageHeader';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { useAppSelector } from '@/store';

const tabs = [
  { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
  { id: 'security', label: 'Security', icon: <Lock className="w-4 h-4" /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
  { id: 'billing', label: 'Billing', icon: <CreditCard className="w-4 h-4" /> },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const { user } = useAppSelector((s) => s.auth);

  return (
    <>
      <Navbar title="Settings" />
      <main className="flex-1 p-6 animate-fade-in">
        <PageHeader title="Settings" subtitle="Manage your account preferences" />

        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="w-48 shrink-0">
            <nav className="space-y-0.5">
              {tabs.map((tab) => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={cn('w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left', activeTab === tab.id ? 'bg-brand-50 text-brand-700' : 'text-surface-600 hover:bg-surface-100 hover:text-surface-900')}>
                  {tab.icon}{tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {activeTab === 'profile' && (
              <Card>
                <h3 className="text-sm font-semibold text-surface-900 mb-5">Profile Information</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-surface-700 mb-1.5">First name</label>
                      <input defaultValue={user?.firstName} className="input-base" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-surface-700 mb-1.5">Last name</label>
                      <input defaultValue={user?.lastName} className="input-base" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-surface-700 mb-1.5">Email address</label>
                    <input defaultValue={user?.email} type="email" className="input-base" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-surface-700 mb-1.5">Phone number</label>
                    <input defaultValue={user?.phone} placeholder="+1 555 000 0000" className="input-base" />
                  </div>
                  <div className="pt-2">
                    <Button size="sm">Save changes</Button>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'security' && (
              <Card>
                <h3 className="text-sm font-semibold text-surface-900 mb-5">Security Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-surface-700 mb-1.5">Current password</label>
                    <input type="password" placeholder="••••••••" className="input-base" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-surface-700 mb-1.5">New password</label>
                    <input type="password" placeholder="••••••••" className="input-base" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-surface-700 mb-1.5">Confirm new password</label>
                    <input type="password" placeholder="••••••••" className="input-base" />
                  </div>
                  <div className="pt-2 flex gap-2">
                    <Button size="sm">Update password</Button>
                    <Button variant="outline" size="sm" leftIcon={<Shield className="w-4 h-4" />}>Sign out all devices</Button>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'notifications' && (
              <Card>
                <h3 className="text-sm font-semibold text-surface-900 mb-5">Notification Preferences</h3>
                <div className="space-y-4">
                  {[
                    { label: 'New booking confirmations', desc: 'Get notified when a booking is confirmed', enabled: true },
                    { label: 'Booking cancellations', desc: 'Alert when a customer cancels a reservation', enabled: true },
                    { label: 'Platform announcements', desc: 'Product updates and new features', enabled: false },
                    { label: 'Weekly analytics digest', desc: 'Summary of your performance metrics', enabled: true },
                  ].map((notif) => (
                    <div key={notif.label} className="flex items-center justify-between py-3 border-b border-surface-100 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-surface-800">{notif.label}</p>
                        <p className="text-xs text-surface-500">{notif.desc}</p>
                      </div>
                      <button className={cn('w-10 h-5.5 rounded-full transition-colors duration-200 relative shrink-0', notif.enabled ? 'bg-brand-600' : 'bg-surface-200')} style={{ height: '22px', width: '40px' }}>
                        <span className={cn('absolute top-0.5 w-4.5 h-4 rounded-full bg-white shadow-sm transition-transform duration-200', notif.enabled ? 'translate-x-5' : 'translate-x-0.5')} style={{ width: '18px', height: '18px', top: '2px', left: notif.enabled ? '19px' : '2px' }} />
                      </button>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {activeTab === 'billing' && (
              <Card>
                <h3 className="text-sm font-semibold text-surface-900 mb-5">Billing & Subscription</h3>
                <div className="p-4 bg-brand-50 border border-brand-200 rounded-xl mb-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-brand-800">Pro Plan</p>
                      <p className="text-xs text-brand-600">$49/month · Renews April 29, 2026</p>
                    </div>
                    <Button variant="outline" size="sm" className="border-brand-300 text-brand-700">Manage Plan</Button>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-surface-700 mb-3">Payment Method</p>
                  <div className="flex items-center gap-3 p-3 border border-surface-200 rounded-lg">
                    <div className="w-10 h-7 bg-surface-900 rounded-md flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold">VISA</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-surface-800">•••• •••• •••• 4242</p>
                      <p className="text-xs text-surface-500">Expires 12/27</p>
                    </div>
                    <Button variant="ghost" size="xs" className="ml-auto">Update</Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </main>
    </>
  );
}