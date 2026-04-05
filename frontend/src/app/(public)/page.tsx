'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowRight, UtensilsCrossed, Star, CheckCircle2, Calendar,
  BarChart3, Shield, Zap, Globe, Users, ChevronRight, Play,
  TrendingUp, Clock, Sparkles, Menu, X, ArrowUpRight
} from 'lucide-react';
import Button from '@/components/ui/Button';

const NAV_LINKS = ['Features', 'Pricing', 'About', 'Contact'];

const STATS = [
  { value: '143+', label: 'Restaurants' },
  { value: '18K+', label: 'Bookings' },
  { value: '99.9%', label: 'Uptime' },
  { value: '4.9★', label: 'Rating' },
];

const FEATURES = [
  { icon: <Calendar className="w-5 h-5" />, title: 'Smart Reservations', desc: 'Real-time availability with atomic double-booking prevention across all your tables.', color: 'from-indigo-500 to-blue-500' },
  { icon: <BarChart3 className="w-5 h-5" />, title: 'Advanced Analytics', desc: 'Revenue trends, occupancy heatmaps, and customer behavior insights in one dashboard.', color: 'from-violet-500 to-purple-500' },
  { icon: <Shield className="w-5 h-5" />, title: 'Enterprise Security', desc: 'JWT rotation, role-based access, and rate limiting out of the box.', color: 'from-emerald-500 to-teal-500' },
  { icon: <Zap className="w-5 h-5" />, title: 'Lightning Fast', desc: 'Sub-100ms API responses with optimized queries and intelligent caching layers.', color: 'from-amber-500 to-orange-500' },
  { icon: <Globe className="w-5 h-5" />, title: 'Multi-location', desc: 'Manage unlimited restaurant branches from a single unified command center.', color: 'from-pink-500 to-rose-500' },
  { icon: <Users className="w-5 h-5" />, title: 'Team Management', desc: 'Role-based access for admins, owners, and staff with granular permissions.', color: 'from-cyan-500 to-blue-500' },
];

const TESTIMONIALS = [
  { name: 'Marco Rossi', role: 'Owner, Bella Italia', avatar: 'MR', rating: 5, text: 'RestoReserve completely eliminated double bookings. Revenue is up 30% in just 3 months.' },
  { name: 'Priya Sharma', role: 'GM, The Spice Route', avatar: 'PS', rating: 5, text: 'The analytics dashboard is incredible. We finally understand our peak hours and can staff accordingly.' },
  { name: 'Alex Chen', role: 'Owner, Sakura Garden', avatar: 'AC', rating: 5, text: 'Setup took under 20 minutes. The customer experience since switching has been transformative.' },
];

const PRICING = [
  {
    name: 'Starter',
    price: 29,
    desc: 'Perfect for single-location restaurants',
    features: ['1 restaurant location', 'Up to 20 tables', 'Basic analytics', 'Email support', '500 bookings/mo'],
    cta: 'Start free trial',
    highlight: false,
  },
  {
    name: 'Pro',
    price: 79,
    desc: 'For growing restaurant businesses',
    features: ['5 restaurant locations', 'Unlimited tables', 'Advanced analytics', 'Priority support', 'Unlimited bookings', 'Custom cancellation policies', 'API access'],
    cta: 'Start free trial',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: null,
    desc: 'For large chains and franchises',
    features: ['Unlimited locations', 'White-label option', 'Custom analytics', 'Dedicated support', 'SLA guarantee', 'Custom integrations', 'On-premise option'],
    cta: 'Contact sales',
    highlight: false,
  },
];

function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

export default function LandingPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const featuresAnim = useScrollAnimation();
  const testimonialsAnim = useScrollAnimation();
  const pricingAnim = useScrollAnimation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">

      {/* ── Navbar ── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-xl shadow-card border-b border-slate-100' : 'bg-transparent'}`}>
        <div className="container-base flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center shadow-brand transition-transform duration-300 group-hover:scale-105">
              <UtensilsCrossed className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-bold text-slate-900 text-sm">RestoReserve <span className="text-indigo-600">Pro</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <Link key={item} href={`/${item.toLowerCase()}`}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-150">
                {item}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <Link href="/login" className="hidden sm:block">
              <Button variant="ghost" size="sm">Sign in</Button>
            </Link>
            <Link href="/register">
              <Button size="sm" pill rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                Get started free
              </Button>
            </Link>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 transition-colors">
              {mobileOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 animate-fade-up">
            {NAV_LINKS.map((item) => (
              <Link key={item} href={`/${item.toLowerCase()}`}
                className="block px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-colors">
                {item}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center pt-16 gradient-mesh overflow-hidden">
        {/* Decorative orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl pointer-events-none animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-200/25 rounded-full blur-3xl pointer-events-none" style={{ animationDelay: '3s', animation: 'float 8s ease-in-out infinite 3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-100/20 rounded-full blur-3xl pointer-events-none" />

        <div className="container-base relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center">

            {/* Pill badge */}
            <div className="inline-flex items-center gap-2.5 bg-white border border-indigo-100 text-indigo-700 text-xs font-semibold px-4 py-2 rounded-full mb-8 shadow-card animate-fade-up">
              <span className="flex items-center justify-center w-4 h-4 bg-indigo-600 rounded-full">
                <Sparkles className="w-2.5 h-2.5 text-white" />
              </span>
              Now serving 143+ restaurants worldwide
              <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />
            </div>

            {/* Headline */}
            <h1 className="text-6xl md:text-7xl font-black text-slate-900 leading-[1.05] tracking-tight mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Restaurant management
              <br />
              <span className="gradient-text">reimagined.</span>
            </h1>

            <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed font-medium animate-fade-up" style={{ animationDelay: '0.2s' }}>
              The most powerful reservation and management platform built for modern restaurants. From first booking to final report — everything in one place.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-12 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <Link href="/register">
                <Button size="xl" pill className="shadow-brand" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Start free 14-day trial
                </Button>
              </Link>
              <button className="flex items-center gap-3 px-5 py-3 text-slate-600 hover:text-slate-900 font-semibold transition-colors group">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-elevated border border-slate-100 group-hover:scale-105 transition-transform duration-200">
                  <Play className="w-4 h-4 text-indigo-600 ml-0.5" />
                </div>
                Watch demo
              </button>
            </div>

            <p className="text-xs text-slate-400 font-medium mb-16 animate-fade-up" style={{ animationDelay: '0.4s' }}>
              No credit card required · Setup in 20 minutes · Cancel anytime
            </p>

            {/* Social proof */}
            <div className="flex flex-wrap items-center justify-center gap-8 animate-fade-up" style={{ animationDelay: '0.5s' }}>
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl font-black text-slate-900">{stat.value}</p>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Dashboard Preview Card */}
          <div className="mt-20 max-w-5xl mx-auto animate-fade-up" style={{ animationDelay: '0.6s' }}>
            <div className="relative">
              <div className="absolute inset-0 gradient-brand rounded-3xl blur-2xl opacity-20 scale-105" />
              <div className="relative bg-white rounded-3xl border border-slate-200 shadow-float overflow-hidden">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 border-b border-slate-200">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex-1 mx-4 h-6 bg-white rounded-lg border border-slate-200 flex items-center px-3">
                    <span className="text-[10px] text-slate-400 font-medium">app.restoreserve.pro/dashboard</span>
                  </div>
                </div>
                {/* Dashboard mock */}
                <div className="p-6 bg-slate-50">
                  <div className="grid grid-cols-4 gap-3 mb-4">
                    {[
                      { label: 'Total Bookings', val: '18,293', trend: '+12%', color: 'bg-indigo-500' },
                      { label: 'Revenue', val: '$98K', trend: '+22%', color: 'bg-emerald-500' },
                      { label: 'Restaurants', val: '143', trend: '+8%', color: 'bg-violet-500' },
                      { label: 'Avg Rating', val: '4.9★', trend: '+0.2', color: 'bg-amber-500' },
                    ].map((card) => (
                      <div key={card.label} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-card">
                        <div className={`w-6 h-1.5 ${card.color} rounded-full mb-3`} />
                        <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">{card.label}</p>
                        <p className="text-lg font-black text-slate-900">{card.val}</p>
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">{card.trend}</span>
                      </div>
                    ))}
                  </div>
                  {/* Chart placeholder */}
                  <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-card h-32 flex items-end gap-1.5 px-6">
                    {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 100].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t-lg gradient-brand opacity-80 transition-all duration-300 hover:opacity-100" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-24 px-4 bg-white" ref={featuresAnim.ref}>
        <div className="container-base">
          <div className="text-center mb-16">
            <p className="section-label">Features</p>
            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Everything your restaurant needs</h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">A complete platform designed for restaurant owners who demand the best — not just a booking form.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className={`group relative p-6 rounded-2xl border border-slate-100 bg-white hover:border-transparent hover:shadow-elevated transition-all duration-300 cursor-default overflow-hidden ${featuresAnim.isVisible ? 'animate-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="absolute inset-0 gradient-brand-subtle opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                <div className="relative z-10">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white mb-5 transition-transform duration-300 group-hover:scale-110 shadow-sm`}>
                    {f.icon}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
                  <div className="flex items-center gap-1 mt-4 text-xs font-semibold text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    Learn more <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Social Proof / Logos Strip ── */}
      <section className="py-12 bg-slate-50 border-y border-slate-100 overflow-hidden">
        <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-8">Trusted by restaurants worldwide</p>
        <div className="flex gap-12 items-center justify-center flex-wrap px-8">
          {['The Golden Fork', 'Sakura Garden', 'Bella Italia', 'Spice Route', 'Le Jardin', 'Harbor Grill'].map((name) => (
            <div key={name} className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors cursor-default">
              <UtensilsCrossed className="w-4 h-4" />
              <span className="text-sm font-semibold">{name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="py-24 px-4">
        <div className="container-base">
          <div className="text-center mb-16">
            <p className="section-label">How it works</p>
            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Up and running in minutes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-indigo-200 via-violet-200 to-indigo-200" />
            {[
              { step: '01', icon: <UtensilsCrossed className="w-6 h-6" />, title: 'Add your restaurant', desc: 'Set up your restaurant profile, add tables, and configure opening hours in minutes.' },
              { step: '02', icon: <Calendar className="w-6 h-6" />, title: 'Accept reservations', desc: 'Customers book in real-time. Smart slot management prevents double bookings automatically.' },
              { step: '03', icon: <TrendingUp className="w-6 h-6" />, title: 'Grow with insights', desc: 'Use analytics to understand peak hours, optimize staffing, and boost revenue.' },
            ].map((item, i) => (
              <div key={item.step} className="relative text-center">
                <div className="w-20 h-20 rounded-2xl gradient-brand flex items-center justify-center text-white mx-auto mb-5 shadow-brand">
                  {item.icon}
                </div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 ml-8 bg-white border border-indigo-100 text-indigo-600 text-xs font-black px-2.5 py-1 rounded-full">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 px-4 bg-slate-50 border-y border-slate-100" ref={testimonialsAnim.ref}>
        <div className="container-base">
          <div className="text-center mb-16">
            <p className="section-label">Testimonials</p>
            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Loved by restaurant owners</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.name}
                className={`bg-white p-6 rounded-2xl border border-slate-100 shadow-card hover:shadow-elevated transition-all duration-300 ${testimonialsAnim.isVisible ? 'animate-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed mb-5 font-medium">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center text-white text-xs font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="py-24 px-4" ref={pricingAnim.ref}>
        <div className="container-base">
          <div className="text-center mb-16">
            <p className="section-label">Pricing</p>
            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Simple, transparent pricing</h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">Start free. Scale as you grow. No hidden fees, no surprises.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PRICING.map((plan, i) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-6 transition-all duration-300 ${pricingAnim.isVisible ? 'animate-fade-up' : 'opacity-0'} ${
                  plan.highlight
                    ? 'gradient-brand text-white shadow-brand scale-105 border-0'
                    : 'bg-white border border-slate-200 shadow-card hover:shadow-elevated'
                }`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-black px-3 py-1 rounded-full shadow-sm">
                    Most Popular
                  </div>
                )}
                <p className={`text-sm font-bold mb-1 ${plan.highlight ? 'text-white/80' : 'text-slate-500'}`}>{plan.name}</p>
                <div className="flex items-baseline gap-1 mb-2">
                  {plan.price ? (
                    <>
                      <span className={`text-4xl font-black ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>${plan.price}</span>
                      <span className={`text-sm font-medium ${plan.highlight ? 'text-white/60' : 'text-slate-400'}`}>/mo</span>
                    </>
                  ) : (
                    <span className={`text-3xl font-black ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>Custom</span>
                  )}
                </div>
                <p className={`text-xs mb-5 ${plan.highlight ? 'text-white/70' : 'text-slate-400'}`}>{plan.desc}</p>
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-center gap-2.5 text-sm ${plan.highlight ? 'text-white/90' : 'text-slate-600'}`}>
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${plan.highlight ? 'text-white' : 'text-emerald-500'}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={plan.price ? '/register' : '/contact'} className="block">
                  <Button
                    variant={plan.highlight ? 'white' : 'outline'}
                    className="w-full"
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-24 px-4">
        <div className="container-base">
          <div className="relative overflow-hidden gradient-brand rounded-3xl p-12 text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-16 -mt-16" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-12 -mb-12" />
            <div className="relative z-10">
              <p className="text-white/70 text-sm font-semibold uppercase tracking-widest mb-4">Start today</p>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Ready to transform your restaurant?</h2>
              <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">Join 143+ restaurants already using RestoReserve Pro to manage reservations, grow revenue, and delight customers.</p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/register">
                  <Button variant="white" size="lg" pill rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Get started for free
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="ghost" size="lg" pill className="text-white hover:bg-white/10 hover:text-white border border-white/20">
                    Talk to sales
                  </Button>
                </Link>
              </div>
              <p className="text-white/50 text-xs mt-5">No credit card · 14-day trial · Cancel anytime</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-slate-900 text-white py-16 px-4">
        <div className="container-base">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-xl gradient-brand flex items-center justify-center shadow-brand">
                  <UtensilsCrossed className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-white">RestoReserve <span className="text-indigo-400">Pro</span></span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                The most powerful restaurant reservation and management platform built for modern businesses.
              </p>
            </div>
            {[
              { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
            ].map((col) => (
              <div key={col.title}>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">{col.title}</p>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="text-sm text-slate-500 hover:text-white transition-colors">{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-slate-800">
            <p className="text-xs text-slate-600">© 2026 RestoReserve Pro. All rights reserved.</p>
            <div className="flex gap-5">
              {['Privacy', 'Terms', 'Security'].map((link) => (
                <Link key={link} href="#" className="text-xs text-slate-600 hover:text-slate-400 transition-colors">{link}</Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}