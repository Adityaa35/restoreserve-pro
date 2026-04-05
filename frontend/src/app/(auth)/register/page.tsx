'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, UtensilsCrossed, ArrowRight, Check, Store, Users } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/store';
import { registerThunk } from '@/store/slices/authSlice';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const schema = z.object({
  firstName: z.string().min(2, 'Required'),
  lastName: z.string().min(2, 'Required'),
  email: z.string().email('Valid email required'),
  password: z.string().min(8, 'Min 8 characters').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Need uppercase, lowercase & number'),
  role: z.enum(['customer', 'owner']),
});
type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((s) => s.auth);
  const [showPwd, setShowPwd] = useState(false);

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { role: 'customer' },
  });

  const role = watch('role');
  const pwd = watch('password') || '';
  const checks = [
    { label: 'At least 8 characters', ok: pwd.length >= 8 },
    { label: 'Uppercase letter', ok: /[A-Z]/.test(pwd) },
    { label: 'Number included', ok: /\d/.test(pwd) },
  ];
  const strength = checks.filter((c) => c.ok).length;
  const strengthColors = ['bg-slate-200', 'bg-red-400', 'bg-amber-400', 'bg-emerald-500'];
  const strengthLabels = ['', 'Weak', 'Fair', 'Strong'];

  const onSubmit = async (data: FormData) => {
    const result = await dispatch(registerThunk(data));
    if (registerThunk.fulfilled.match(result)) router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/20 flex items-center justify-center p-6">
      <div className="w-full max-w-lg animate-fade-up">

        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center shadow-brand">
            <UtensilsCrossed className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-slate-900 text-lg">RestoReserve <span className="text-indigo-600">Pro</span></span>
        </div>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-float p-8">
          <h2 className="text-2xl font-black text-slate-900 mb-1 tracking-tight text-center">Create your account</h2>
          <p className="text-slate-400 text-sm mb-7 text-center">Get started with RestoReserve Pro — free for 14 days</p>

          {/* Role selector */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { value: 'customer', icon: <Users className="w-5 h-5" />, label: 'Customer', desc: 'Make reservations' },
              { value: 'owner', icon: <Store className="w-5 h-5" />, label: 'Restaurant Owner', desc: 'Manage your venues' },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setValue('role', opt.value as 'customer' | 'owner')}
                className={cn(
                  'flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-200 text-left',
                  role === opt.value
                    ? 'border-indigo-500 bg-indigo-50 shadow-glow'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                )}
              >
                <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', role === opt.value ? 'gradient-brand text-white' : 'bg-slate-100 text-slate-500')}>
                  {opt.icon}
                </div>
                <span className={cn('text-sm font-bold', role === opt.value ? 'text-indigo-700' : 'text-slate-700')}>{opt.label}</span>
                <span className={cn('text-xs', role === opt.value ? 'text-indigo-500' : 'text-slate-400')}>{opt.desc}</span>
              </button>
            ))}
          </div>

          {error && (
            <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">First name</label>
                <input {...register('firstName')} placeholder="James" className={cn('input-field', errors.firstName && 'border-red-400')} />
                {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Last name</label>
                <input {...register('lastName')} placeholder="Wilson" className={cn('input-field', errors.lastName && 'border-red-400')} />
                {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName.message}</p>}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Email address</label>
              <input {...register('email')} type="email" placeholder="you@restaurant.com" className={cn('input-field', errors.email && 'border-red-400')} />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <input {...register('password')} type={showPwd ? 'text' : 'password'} placeholder="Create a strong password" className={cn('input-field pr-11', errors.password && 'border-red-400')} />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password strength */}
              {pwd && (
                <div className="mt-2.5">
                  <div className="flex gap-1 mb-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className={cn('h-1 flex-1 rounded-full transition-all duration-300', i <= strength ? strengthColors[strength] : 'bg-slate-200')} />
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {checks.map((c) => (
                        <span key={c.label} className={cn('text-[10px] font-semibold flex items-center gap-1 transition-colors', c.ok ? 'text-emerald-600' : 'text-slate-400')}>
                          <Check className="w-3 h-3" />{c.label}
                        </span>
                      ))}
                    </div>
                    <span className={cn('text-[10px] font-bold', strength > 0 && ['', 'text-red-500', 'text-amber-600', 'text-emerald-600'][strength])}>
                      {strengthLabels[strength]}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <Button type="submit" className="w-full" size="lg" isLoading={isLoading} rightIcon={!isLoading ? <ArrowRight className="w-4 h-4" /> : undefined}>
              Create free account
            </Button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-4">
            By creating an account, you agree to our{' '}
            <Link href="#" className="text-indigo-600 hover:underline">Terms</Link> and{' '}
            <Link href="#" className="text-indigo-600 hover:underline">Privacy Policy</Link>
          </p>
        </div>

        <p className="text-center text-sm text-slate-500 mt-5">
          Already have an account?{' '}
          <Link href="/login" className="text-indigo-600 font-bold hover:text-indigo-700">Sign in</Link>
        </p>
      </div>
    </div>
  );
}