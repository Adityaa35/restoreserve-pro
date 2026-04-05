import Link from 'next/link';
import {
  ArrowRight, UtensilsCrossed, Users, Globe, Shield,
  TrendingUp, Heart, Zap, Star, CheckCircle2
} from 'lucide-react';
import Button from '@/components/ui/Button';

const TEAM = [
  { name: 'Aryan Mehta', role: 'CEO & Co-founder', avatar: 'AM', bio: 'Former VP at OpenTable. 10+ years in restaurant tech and SaaS.' },
  { name: 'Sofia Martinez', role: 'CTO & Co-founder', avatar: 'SM', bio: 'Ex-Stripe engineer. Built payment systems at scale for 5M+ users.' },
  { name: 'James Wu', role: 'Head of Product', avatar: 'JW', bio: 'Previously at Notion and Linear. Obsessed with clean, fast products.' },
  { name: 'Priya Kapoor', role: 'Head of Design', avatar: 'PK', bio: 'Led design at Figma and Airbnb. Makes complexity feel effortless.' },
  { name: 'David Okonkwo', role: 'Head of Engineering', avatar: 'DO', bio: 'Distributed systems expert. Previously at Google and Cloudflare.' },
  { name: 'Emma Laurent', role: 'Head of Customer Success', avatar: 'EL', bio: 'Helped 500+ restaurants grow. Speaks four languages fluently.' },
];

const VALUES = [
  { icon: <Zap className="w-5 h-5" />, title: 'Speed over perfection', desc: 'We ship fast, learn fast, and improve fast. Done is better than perfect — but we never stop iterating.', color: 'from-amber-500 to-orange-500' },
  { icon: <Heart className="w-5 h-5" />, title: 'Customer obsession', desc: "Every feature we build starts with a real restaurant owner's problem. We are their biggest advocates.", color: 'from-pink-500 to-rose-500' },
  { icon: <Shield className="w-5 h-5" />, title: 'Trust through transparency', desc: 'We publish our uptime, changelog, and roadmap publicly. No surprises, ever.', color: 'from-emerald-500 to-teal-500' },
  { icon: <Globe className="w-5 h-5" />, title: 'Built for everyone', desc: 'From a single family bistro to a 50-location franchise — our platform scales without friction.', color: 'from-indigo-500 to-violet-500' },
];

const MILESTONES = [
  { year: '2022', title: 'Founded in New York', desc: 'Aryan and Sofia quit their jobs after seeing restaurant owners struggle with double-bookings every night.' },
  { year: '2023', title: 'First 10 restaurants', desc: 'Launched the MVP in beta. Our first 10 customers helped shape every core feature we have today.' },
  { year: '2024', title: '$4M seed round', desc: 'Raised funding to expand the team and build enterprise features. Crossed 1,000 monthly bookings.' },
  { year: '2025', title: '100 restaurants & Series A', desc: 'Hit 100 restaurants on the platform, raised $12M Series A to fuel international expansion.' },
  { year: '2026', title: '143+ restaurants worldwide', desc: 'Operating across 12 countries with 18,000+ monthly bookings and 99.9% uptime.' },
];

const STATS = [
  { value: '143+', label: 'Restaurants', icon: <UtensilsCrossed className="w-5 h-5" /> },
  { value: '18K+', label: 'Monthly bookings', icon: <TrendingUp className="w-5 h-5" /> },
  { value: '12', label: 'Countries', icon: <Globe className="w-5 h-5" /> },
  { value: '4.9★', label: 'Customer rating', icon: <Star className="w-5 h-5" /> },
  { value: '99.9%', label: 'Uptime SLA', icon: <Shield className="w-5 h-5" /> },
  { value: '28', label: 'Team members', icon: <Users className="w-5 h-5" /> },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100">
        <div className="container-base flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center shadow-brand transition-transform duration-300 group-hover:scale-105">
              <UtensilsCrossed className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-900 text-sm">
              RestoReserve <span className="text-indigo-600">Pro</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-1">
            {['Features', 'Pricing', 'About', 'Contact'].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-150 ${
                  item === 'About'
                    ? 'text-indigo-600 bg-indigo-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {item}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login"><Button variant="ghost" size="sm">Sign in</Button></Link>
            <Link href="/register">
              <Button size="sm" pill rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                Get started free
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-24 px-4 text-center bg-gradient-to-b from-indigo-50/50 via-white to-white relative overflow-hidden">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-indigo-200/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-1/4 w-56 h-56 bg-violet-200/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl mx-auto relative z-10">
          <p className="section-label">Our story</p>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight mb-6 leading-tight">
            Built by people who love<br />
            <span className="gradient-text">great restaurants.</span>
          </h1>
          <p className="text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto">
            We started RestoReserve Pro because we watched brilliant restaurant owners lose customers to outdated booking systems.
            We knew there had to be a better way.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 px-4">
        <div className="container-base max-w-4xl">
          <div className="relative overflow-hidden gradient-brand rounded-3xl p-10 md:p-14 text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-16 -mt-16" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-12 -mb-12" />
            <div className="relative z-10">
              <p className="text-white/70 text-sm font-bold uppercase tracking-widest mb-4">Our mission</p>
              <p className="text-2xl md:text-3xl font-black text-white leading-tight max-w-2xl mx-auto">
                "To give every restaurant owner — from a single bistro to a global chain — the technology tools they need to thrive."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 bg-slate-50 border-y border-slate-100">
        <div className="container-base">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-3">
                  {s.icon}
                </div>
                <p className="text-3xl font-black text-slate-900 mb-1">{s.value}</p>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-4">
        <div className="container-base max-w-3xl">
          <div className="text-center mb-14">
            <p className="section-label">Timeline</p>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">How we got here</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-200" />
            <div className="space-y-8">
              {MILESTONES.map((m) => (
                <div key={m.year} className="flex gap-6 relative">
                  <div className="relative z-10 shrink-0">
                    <div className="w-16 h-16 rounded-2xl gradient-brand flex items-center justify-center shadow-brand">
                      <span className="text-white text-xs font-black">{m.year}</span>
                    </div>
                  </div>
                  <div className="flex-1 pb-2 pt-3">
                    <h3 className="text-base font-bold text-slate-900 mb-1">{m.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-4 bg-slate-50 border-y border-slate-100">
        <div className="container-base">
          <div className="text-center mb-14">
            <p className="section-label">What we believe</p>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Our values</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              These are not words on a wall. They are how we make decisions every day.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="group bg-white rounded-2xl border border-slate-100 p-6 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${v.color} flex items-center justify-center text-white mb-4 transition-transform duration-300 group-hover:scale-110 shadow-sm`}>
                  {v.icon}
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-4">
        <div className="container-base">
          <div className="text-center mb-14">
            <p className="section-label">The team</p>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Meet the people behind it</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              A small, focused team of engineers, designers, and operators who genuinely love what they build.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="group bg-white rounded-2xl border border-slate-100 p-6 shadow-card hover:shadow-elevated hover:border-indigo-100 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl gradient-brand flex items-center justify-center text-white text-sm font-black shadow-brand">
                    {member.avatar}
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-center transition-colors text-slate-500">
                      <span className="text-[10px] font-black">in</span>
                    </button>
                    <button className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-sky-50 hover:text-sky-500 flex items-center justify-center transition-colors text-slate-500">
                      <span className="text-[10px] font-black">𝕏</span>
                    </button>
                  </div>
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-0.5">{member.name}</h3>
                <p className="text-xs font-semibold text-indigo-600 mb-3">{member.role}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>

          {/* Hiring CTA */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4">
              <div className="flex -space-x-2">
                {['AM', 'SM', 'JW'].map((a) => (
                  <div key={a} className="w-8 h-8 rounded-full gradient-brand flex items-center justify-center text-white text-[10px] font-bold ring-2 ring-white">
                    {a}
                  </div>
                ))}
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-800">We are hiring!</p>
                <p className="text-xs text-slate-500">Join our growing team of 28</p>
              </div>
              <Link href="/contact">
                <Button size="sm" variant="outline" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                  View openings
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Investors */}
      <section className="py-16 px-4 bg-slate-50 border-y border-slate-100">
        <div className="container-base text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Backed by world-class investors</p>
          <div className="flex flex-wrap items-center justify-center gap-10">
            {['Sequoia Capital', 'Y Combinator', 'Andreessen Horowitz', 'First Round Capital'].map((inv) => (
              <div key={inv} className="flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors cursor-default">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="text-sm font-bold">{inv}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="container-base">
          <div className="relative overflow-hidden gradient-brand rounded-3xl p-12 text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-16 -mt-16" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-12 -mb-12" />
            <div className="relative z-10">
              <h2 className="text-4xl font-black text-white mb-3">Join 143+ restaurants on RestoReserve Pro</h2>
              <p className="text-white/70 mb-8 max-w-lg mx-auto text-lg">
                Start your free 14-day trial today. No credit card, no commitment.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/register">
                  <Button variant="white" size="lg" pill rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Get started for free
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="ghost" size="lg" pill className="text-white border border-white/20 hover:bg-white/10 hover:text-white">
                    Get in touch
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-10 px-4">
        <div className="container-base flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg gradient-brand flex items-center justify-center shadow-brand">
              <UtensilsCrossed className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-bold text-slate-700">
              RestoReserve <span className="text-indigo-600">Pro</span>
            </span>
          </div>
          <p className="text-xs text-slate-400">© 2026 RestoReserve Pro. All rights reserved.</p>
          <div className="flex gap-5">
            {['Privacy', 'Terms', 'Support'].map((link) => (
              <Link key={link} href="#" className="text-xs text-slate-400 hover:text-slate-600 transition-colors">
                {link}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}