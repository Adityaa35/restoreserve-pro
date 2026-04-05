import Link from 'next/link';
import { ArrowRight, UtensilsCrossed, CheckCircle2, X, Zap, Shield, Users, BarChart3 } from 'lucide-react';
import Button from '@/components/ui/Button';

const PLANS = [
  {
    name: 'Starter',
    price: 29,
    desc: 'Perfect for single-location restaurants just getting started.',
    color: 'border-slate-200',
    highlight: false,
    features: [
      { text: '1 restaurant location', included: true },
      { text: 'Up to 20 tables', included: true },
      { text: '500 bookings / month', included: true },
      { text: 'Basic analytics dashboard', included: true },
      { text: 'Email support', included: true },
      { text: 'Multi-location support', included: false },
      { text: 'Advanced analytics', included: false },
      { text: 'API access', included: false },
      { text: 'White-label option', included: false },
    ],
    cta: 'Start free trial',
    href: '/register',
  },
  {
    name: 'Pro',
    price: 79,
    desc: 'For growing restaurants that need more power and flexibility.',
    color: 'border-indigo-500',
    highlight: true,
    badge: 'Most Popular',
    features: [
      { text: '5 restaurant locations', included: true },
      { text: 'Unlimited tables', included: true },
      { text: 'Unlimited bookings', included: true },
      { text: 'Advanced analytics & reports', included: true },
      { text: 'Priority support', included: true },
      { text: 'Multi-location support', included: true },
      { text: 'Custom cancellation policies', included: true },
      { text: 'API access', included: true },
      { text: 'White-label option', included: false },
    ],
    cta: 'Start free trial',
    href: '/register',
  },
  {
    name: 'Enterprise',
    price: null,
    desc: 'For large chains, franchises, and hospitality groups.',
    color: 'border-slate-200',
    highlight: false,
    features: [
      { text: 'Unlimited locations', included: true },
      { text: 'Unlimited tables', included: true },
      { text: 'Unlimited bookings', included: true },
      { text: 'Custom analytics & BI', included: true },
      { text: 'Dedicated account manager', included: true },
      { text: 'Multi-location support', included: true },
      { text: 'SLA uptime guarantee', included: true },
      { text: 'API access + webhooks', included: true },
      { text: 'White-label option', included: true },
    ],
    cta: 'Contact sales',
    href: '/contact',
  },
];

const FAQS = [
  { q: 'Is there a free trial?', a: 'Yes — all plans include a 14-day free trial. No credit card required to start.' },
  { q: 'Can I change plans later?', a: 'Absolutely. You can upgrade, downgrade, or cancel at any time from your billing settings.' },
  { q: 'What counts as a booking?', a: 'Any confirmed reservation made through the platform counts. Cancelled bookings are not counted against your monthly limit.' },
  { q: 'Do you offer discounts for annual billing?', a: 'Yes — paying annually saves you 20% compared to monthly billing. Toggle above to see annual pricing.' },
  { q: 'Is there an onboarding fee?', a: 'No setup or onboarding fees — ever. You pay only for your monthly or annual subscription.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit cards (Visa, Mastercard, Amex) and can arrange bank transfers for Enterprise plans.' },
];

const TRUST = [
  { icon: <Zap className="w-5 h-5" />, label: 'No setup fees', desc: 'Start immediately, pay nothing upfront' },
  { icon: <Shield className="w-5 h-5" />, label: 'Cancel anytime', desc: 'No long-term contracts required' },
  { icon: <Users className="w-5 h-5" />, label: '24/7 support', desc: 'We are always here to help' },
  { icon: <BarChart3 className="w-5 h-5" />, label: '99.9% uptime', desc: 'Enterprise-grade reliability' },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100">
        <div className="container-base flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center shadow-brand transition-transform duration-300 group-hover:scale-105">
              <UtensilsCrossed className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-900 text-sm">RestoReserve <span className="text-indigo-600">Pro</span></span>
          </Link>
          <div className="hidden md:flex items-center gap-1">
            {['Features', 'Pricing', 'About', 'Contact'].map((item) => (
              <Link key={item} href={`/${item.toLowerCase()}`}
                className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-150 ${item === 'Pricing' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}>
                {item}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login"><Button variant="ghost" size="sm">Sign in</Button></Link>
            <Link href="/register"><Button size="sm" pill rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>Get started free</Button></Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 px-4 text-center bg-gradient-to-b from-indigo-50/50 via-white to-white">
        <div className="max-w-2xl mx-auto">
          <p className="section-label">Pricing</p>
          <h1 className="text-5xl font-black text-slate-900 tracking-tight mb-4">
            Simple, transparent pricing
          </h1>
          <p className="text-lg text-slate-500 mb-8 leading-relaxed">
            Start free. Scale as you grow. No hidden fees, no surprises, no lock-in contracts.
          </p>
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-semibold px-4 py-2 rounded-full">
            <CheckCircle2 className="w-4 h-4" />
            14-day free trial on all plans — no credit card required
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-slate-100 bg-slate-50 py-8 px-4">
        <div className="container-base grid grid-cols-2 md:grid-cols-4 gap-6">
          {TRUST.map((t) => (
            <div key={t.label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                {t.icon}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">{t.label}</p>
                <p className="text-xs text-slate-500">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-4">
        <div className="container-base">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-start">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-3xl border-2 p-7 transition-all duration-300 ${
                  plan.highlight
                    ? 'gradient-brand text-white shadow-brand scale-[1.03] border-transparent'
                    : 'bg-white border-slate-200 hover:border-indigo-200 hover:shadow-elevated'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-black px-4 py-1.5 rounded-full shadow-sm whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}

                {/* Plan header */}
                <div className="mb-6">
                  <p className={`text-xs font-black uppercase tracking-widest mb-2 ${plan.highlight ? 'text-white/70' : 'text-slate-400'}`}>
                    {plan.name}
                  </p>
                  <div className="flex items-baseline gap-1 mb-2">
                    {plan.price ? (
                      <>
                        <span className={`text-5xl font-black ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>
                          ${plan.price}
                        </span>
                        <span className={`text-sm font-semibold ${plan.highlight ? 'text-white/60' : 'text-slate-400'}`}>/mo</span>
                      </>
                    ) : (
                      <span className={`text-4xl font-black ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>Custom</span>
                    )}
                  </div>
                  <p className={`text-sm leading-relaxed ${plan.highlight ? 'text-white/75' : 'text-slate-500'}`}>
                    {plan.desc}
                  </p>
                </div>

                {/* CTA */}
                <Link href={plan.href} className="block mb-7">
                  <Button
                    variant={plan.highlight ? 'white' : 'primary'}
                    className={`w-full ${!plan.highlight ? '' : ''}`}
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    {plan.cta}
                  </Button>
                </Link>

                {/* Divider */}
                <div className={`h-px mb-6 ${plan.highlight ? 'bg-white/20' : 'bg-slate-100'}`} />

                {/* Features */}
                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f.text} className={`flex items-center gap-3 text-sm ${
                      plan.highlight
                        ? f.included ? 'text-white/90' : 'text-white/35'
                        : f.included ? 'text-slate-700' : 'text-slate-300'
                    }`}>
                      {f.included ? (
                        <CheckCircle2 className={`w-4 h-4 shrink-0 ${plan.highlight ? 'text-white' : 'text-emerald-500'}`} />
                      ) : (
                        <X className="w-4 h-4 shrink-0" />
                      )}
                      <span className={f.included ? 'font-medium' : 'line-through'}>{f.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Annual discount note */}
          <p className="text-center text-sm text-slate-400 mt-8">
            💡 Save <span className="font-bold text-slate-600">20%</span> with annual billing — contact us to switch.
          </p>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 px-4 bg-slate-50 border-y border-slate-100">
        <div className="container-base max-w-4xl">
          <h2 className="text-2xl font-black text-slate-900 text-center mb-10">Full plan comparison</h2>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left px-6 py-4 text-slate-500 font-semibold">Feature</th>
                  {PLANS.map((p) => (
                    <th key={p.name} className={`px-6 py-4 text-center font-bold ${p.highlight ? 'text-indigo-600' : 'text-slate-700'}`}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Locations', '1', '5', 'Unlimited'],
                  ['Tables', '20', 'Unlimited', 'Unlimited'],
                  ['Monthly bookings', '500', 'Unlimited', 'Unlimited'],
                  ['Analytics', 'Basic', 'Advanced', 'Custom BI'],
                  ['Support', 'Email', 'Priority', 'Dedicated'],
                  ['API access', '—', '✓', '✓ + Webhooks'],
                  ['White-label', '—', '—', '✓'],
                  ['SLA guarantee', '—', '—', '✓'],
                ].map(([feature, ...vals], i) => (
                  <tr key={feature} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                    <td className="px-6 py-3.5 text-slate-600 font-medium">{feature}</td>
                    {vals.map((v, j) => (
                      <td key={j} className={`px-6 py-3.5 text-center ${j === 1 ? 'font-bold text-indigo-600' : 'text-slate-600'}`}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4">
        <div className="container-base max-w-3xl">
          <h2 className="text-3xl font-black text-slate-900 text-center mb-12">Frequently asked questions</h2>
          <div className="space-y-4">
            {FAQS.map((faq) => (
              <div key={faq.q} className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-indigo-200 hover:shadow-card transition-all duration-200">
                <h3 className="text-sm font-bold text-slate-900 mb-2">{faq.q}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container-base">
          <div className="relative overflow-hidden gradient-brand rounded-3xl p-12 text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-16 -mt-16" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-12 -mb-12" />
            <div className="relative z-10">
              <h2 className="text-4xl font-black text-white mb-3">Start your free trial today</h2>
              <p className="text-white/70 mb-8 max-w-lg mx-auto">14 days free. No credit card. Full access to all Pro features during trial.</p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/register">
                  <Button variant="white" size="lg" pill rightIcon={<ArrowRight className="w-4 h-4" />}>
                    Get started free
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="ghost" size="lg" pill className="text-white border border-white/20 hover:bg-white/10 hover:text-white">
                    Talk to sales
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
            <span className="text-sm font-bold text-slate-700">RestoReserve <span className="text-indigo-600">Pro</span></span>
          </div>
          <p className="text-xs text-slate-400">© 2026 RestoReserve Pro. All rights reserved.</p>
          <div className="flex gap-5">
            {['Privacy', 'Terms', 'Support'].map((link) => (
              <Link key={link} href="#" className="text-xs text-slate-400 hover:text-slate-600 transition-colors">{link}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}