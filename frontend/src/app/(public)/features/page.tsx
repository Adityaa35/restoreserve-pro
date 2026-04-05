import Link from 'next/link';
import { ArrowRight, UtensilsCrossed, Calendar, BarChart3, Shield, Zap, Globe, Users, Clock, CreditCard, Bell, Settings } from 'lucide-react';
import Button from '@/components/ui/Button';

const features = [
  {
    category: 'Reservations',
    icon: <Calendar className="w-5 h-5" />,
    color: 'bg-brand-50 text-brand-600',
    items: [
      { title: 'Real-time Availability', desc: 'Instant slot availability with zero double-booking guarantee using atomic database transactions.' },
      { title: 'Smart Slot Generation', desc: 'Auto-generate time slots based on opening hours and configurable duration settings.' },
      { title: 'Guest Management', desc: 'Track guest preferences, special requests, and visit history for personalized experiences.' },
      { title: 'Cancellation Policies', desc: 'Flexible cancellation windows per restaurant with automated enforcement.' },
    ],
  },
  {
    category: 'Analytics',
    icon: <BarChart3 className="w-5 h-5" />,
    color: 'bg-emerald-50 text-emerald-600',
    items: [
      { title: 'Revenue Tracking', desc: 'Monthly and weekly revenue charts with trend analysis and forecasting.' },
      { title: 'Occupancy Reports', desc: 'Table utilization rates, peak hours, and capacity optimization insights.' },
      { title: 'Customer Insights', desc: 'Booking patterns, repeat customer rates, and demographic breakdowns.' },
      { title: 'Export & Reporting', desc: 'Download detailed CSV/PDF reports for any date range and metric.' },
    ],
  },
  {
    category: 'Security',
    icon: <Shield className="w-5 h-5" />,
    color: 'bg-purple-50 text-purple-600',
    items: [
      { title: 'JWT + Refresh Tokens', desc: 'Access tokens expire in 15 minutes with secure rotating refresh tokens.' },
      { title: 'Role-based Access', desc: 'Admin, Owner, and Customer roles with granular permission controls.' },
      { title: 'Rate Limiting', desc: 'Per-endpoint rate limiting to prevent abuse and brute force attacks.' },
      { title: 'Token Reuse Detection', desc: 'Automatic session revocation if refresh token reuse is detected.' },
    ],
  },
  {
    category: 'Platform',
    icon: <Globe className="w-5 h-5" />,
    color: 'bg-amber-50 text-amber-600',
    items: [
      { title: 'Multi-restaurant Support', desc: 'Manage unlimited restaurant locations from one unified dashboard.' },
      { title: 'Table Configuration', desc: 'Indoor, outdoor, bar, private, and rooftop zones with capacity controls.' },
      { title: 'Real-time Notifications', desc: 'Instant alerts for new bookings, cancellations, and platform events.' },
      { title: 'Mobile Responsive', desc: 'Fully optimized for mobile, tablet, and desktop experiences.' },
    ],
  },
];

const highlights = [
  { icon: <Zap className="w-5 h-5" />, label: 'Sub-100ms API', desc: 'Lightning fast responses' },
  { icon: <Shield className="w-5 h-5" />, label: '99.9% Uptime', desc: 'Enterprise reliability' },
  { icon: <Users className="w-5 h-5" />, label: 'Multi-role', desc: 'Admin, Owner, Customer' },
  { icon: <Clock className="w-5 h-5" />, label: '24/7 Support', desc: 'Always available' },
  { icon: <CreditCard className="w-5 h-5" />, label: 'Flexible Billing', desc: 'Pay as you grow' },
  { icon: <Bell className="w-5 h-5" />, label: 'Smart Alerts', desc: 'Real-time notifications' },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-surface-200">
        <div className="page-container flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center">
              <UtensilsCrossed className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-surface-900">RestoReserve Pro</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            {['Features', 'Pricing', 'About', 'Contact'].map((item) => (
              <Link key={item} href={`/${item.toLowerCase()}`}
                className={`text-sm font-medium transition-colors ${item === 'Features' ? 'text-brand-600' : 'text-surface-600 hover:text-surface-900'}`}>
                {item}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login"><Button variant="ghost" size="sm">Sign in</Button></Link>
            <Link href="/register"><Button size="sm">Get started <ArrowRight className="w-3.5 h-3.5" /></Button></Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 px-4 text-center bg-gradient-to-b from-brand-50/50 to-white">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <Settings className="w-3.5 h-3.5" />
            Full Feature Overview
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-surface-900 leading-tight mb-4">
            Built for every part of your restaurant business
          </h1>
          <p className="text-lg text-surface-500 mb-8 leading-relaxed">
            Every feature is designed with real restaurant workflows in mind — from the first booking to the final report.
          </p>
          <Link href="/register">
            <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>Start free trial</Button>
          </Link>
        </div>
      </section>

      {/* Highlights Bar */}
      <section className="border-y border-surface-100 bg-surface-50 py-8 px-4">
        <div className="page-container grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {highlights.map((h) => (
            <div key={h.label} className="flex flex-col items-center text-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                {h.icon}
              </div>
              <p className="text-sm font-semibold text-surface-800">{h.label}</p>
              <p className="text-xs text-surface-500">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Categories */}
      <section className="py-20 px-4">
        <div className="page-container space-y-16">
          {features.map((category, i) => (
            <div key={category.category} className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
              {/* Label Side */}
              <div className="lg:w-72 shrink-0">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${category.color}`}>
                  {category.icon}
                </div>
                <h2 className="text-2xl font-bold text-surface-900 mb-2">{category.category}</h2>
                <p className="text-surface-500 text-sm leading-relaxed">
                  Enterprise-grade {category.category.toLowerCase()} tools designed to scale with your business.
                </p>
              </div>

              {/* Cards Grid */}
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {category.items.map((item) => (
                  <div key={item.title} className="p-5 rounded-2xl border border-surface-200 bg-white hover:border-brand-200 hover:shadow-card transition-all duration-200">
                    <h3 className="text-sm font-semibold text-surface-900 mb-1.5">{item.title}</h3>
                    <p className="text-sm text-surface-500 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-surface-50 border-t border-surface-100">
        <div className="page-container max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-surface-900 mb-4">Ready to get started?</h2>
          <p className="text-surface-500 mb-8">14-day free trial. No credit card required. Setup in 20 minutes.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/register">
              <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>Start free trial</Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">Talk to sales</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-surface-200 py-10 px-4">
        <div className="page-container flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md gradient-brand flex items-center justify-center">
              <UtensilsCrossed className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-bold text-surface-700">RestoReserve Pro</span>
          </div>
          <p className="text-xs text-surface-400">© 2026 RestoReserve Pro. All rights reserved.</p>
          <div className="flex gap-4">
            {['Privacy', 'Terms', 'Support'].map((link) => (
              <Link key={link} href="#" className="text-xs text-surface-400 hover:text-surface-600 transition-colors">{link}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}