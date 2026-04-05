import Link from 'next/link';
import { ArrowRight, UtensilsCrossed, Mail, Phone, MapPin, Clock, MessageSquare, Building2 } from 'lucide-react';
import Button from '@/components/ui/Button';

const contactOptions = [
  {
    icon: <MessageSquare className="w-5 h-5" />,
    color: 'bg-brand-50 text-brand-600',
    title: 'Chat with Sales',
    desc: 'Talk to our team about your restaurant needs.',
    action: 'Start chat',
    detail: 'Average response: 2 minutes',
  },
  {
    icon: <Mail className="w-5 h-5" />,
    color: 'bg-emerald-50 text-emerald-600',
    title: 'Email Support',
    desc: 'Send us a detailed message and we will respond.',
    action: 'Send email',
    detail: 'support@restoreserve.pro',
  },
  {
    icon: <Phone className="w-5 h-5" />,
    color: 'bg-purple-50 text-purple-600',
    title: 'Phone Support',
    desc: 'Speak directly with our support team.',
    action: 'Call us',
    detail: '+1 (555) 000-1234',
  },
];

const offices = [
  { city: 'New York', address: '123 Fifth Avenue, Suite 400, NY 10001', phone: '+1 (555) 000-1234' },
  { city: 'San Francisco', address: '456 Market Street, Suite 200, CA 94102', phone: '+1 (555) 000-5678' },
];

export default function ContactPage() {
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
                className={`text-sm font-medium transition-colors ${item === 'Contact' ? 'text-brand-600' : 'text-surface-600 hover:text-surface-900'}`}>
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
            <Mail className="w-3.5 h-3.5" />
            Get in Touch
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-surface-900 leading-tight mb-4">
            We're here to help your restaurant succeed
          </h1>
          <p className="text-lg text-surface-500 leading-relaxed">
            Whether you have a question, need a demo, or want to talk about enterprise plans — our team is ready.
          </p>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-12 px-4">
        <div className="page-container grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactOptions.map((opt) => (
            <div key={opt.title} className="p-6 rounded-2xl border border-surface-200 bg-white hover:border-brand-200 hover:shadow-card transition-all duration-200 flex flex-col gap-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${opt.color}`}>
                {opt.icon}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-surface-900 mb-1">{opt.title}</h3>
                <p className="text-sm text-surface-500 leading-relaxed mb-3">{opt.desc}</p>
                <p className="text-xs text-surface-400 font-medium">{opt.detail}</p>
              </div>
              <Button variant="outline" size="sm" className="mt-auto">{opt.action}</Button>
            </div>
          ))}
        </div>

        {/* Contact Form + Info */}
        <div className="page-container grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-surface-200 rounded-2xl shadow-soft p-8">
              <h2 className="text-lg font-bold text-surface-900 mb-1">Send us a message</h2>
              <p className="text-sm text-surface-500 mb-6">We'll get back to you within one business day.</p>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-surface-700 mb-1.5">First name</label>
                    <input placeholder="James" className="input-base" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-surface-700 mb-1.5">Last name</label>
                    <input placeholder="Wilson" className="input-base" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-surface-700 mb-1.5">Email address</label>
                  <input type="email" placeholder="james@restaurant.com" className="input-base" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-surface-700 mb-1.5">Phone number</label>
                  <input type="tel" placeholder="+1 555 000 0000" className="input-base" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-surface-700 mb-1.5">Restaurant name</label>
                  <input placeholder="The Golden Fork" className="input-base" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-surface-700 mb-1.5">How can we help?</label>
                  <select className="input-base">
                    <option value="">Select a topic</option>
                    <option>General inquiry</option>
                    <option>Sales & pricing</option>
                    <option>Technical support</option>
                    <option>Enterprise plan</option>
                    <option>Partnership</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-surface-700 mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us more about your restaurant and what you're looking for..."
                    className="input-base resize-none"
                  />
                </div>

                <Button className="w-full" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Send message
                </Button>

                <p className="text-xs text-surface-400 text-center">
                  By submitting this form you agree to our{' '}
                  <Link href="#" className="text-brand-600 hover:underline">Privacy Policy</Link>.
                </p>
              </div>
            </div>
          </div>

          {/* Info Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hours */}
            <div className="p-6 rounded-2xl border border-surface-200 bg-white">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-surface-900">Support Hours</h3>
              </div>
              <div className="space-y-2">
                {[
                  { day: 'Monday – Friday', hours: '9:00 AM – 8:00 PM EST' },
                  { day: 'Saturday', hours: '10:00 AM – 6:00 PM EST' },
                  { day: 'Sunday', hours: 'Email only' },
                ].map((s) => (
                  <div key={s.day} className="flex justify-between text-sm">
                    <span className="text-surface-600 font-medium">{s.day}</span>
                    <span className="text-surface-500">{s.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Offices */}
            <div className="p-6 rounded-2xl border border-surface-200 bg-white">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-surface-900">Our Offices</h3>
              </div>
              <div className="space-y-4">
                {offices.map((office) => (
                  <div key={office.city} className="pb-4 border-b border-surface-100 last:border-0 last:pb-0">
                    <p className="text-sm font-semibold text-surface-800 mb-1">{office.city}</p>
                    <div className="flex items-start gap-1.5 text-xs text-surface-500 mb-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      {office.address}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-surface-500">
                      <Phone className="w-3.5 h-3.5 shrink-0" />
                      {office.phone}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Prompt */}
            <div className="p-5 rounded-2xl bg-brand-50 border border-brand-100">
              <p className="text-sm font-semibold text-brand-800 mb-1">Looking for quick answers?</p>
              <p className="text-xs text-brand-600 mb-3">Check our FAQ for instant answers to common questions.</p>
              <Link href="/faq">
                <Button variant="outline" size="sm" className="border-brand-300 text-brand-700 hover:bg-brand-100 w-full">
                  Browse FAQ
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-surface-200 py-10 px-4 mt-16">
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