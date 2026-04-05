'use client';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatProps {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  iconBg?: string;
  className?: string;
  delay?: number;
}

export default function Stat({ label, value, change, changeLabel, icon, iconBg = 'bg-indigo-50 text-indigo-600', className, delay = 0 }: StatProps) {
  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;

  return (
    <div
      className={cn('card p-5 hover:shadow-elevated transition-all duration-300 group cursor-default', className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">{label}</p>
        {icon && (
          <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110', iconBg)}>
            {icon}
          </div>
        )}
      </div>

      <p className="text-2xl font-bold text-slate-900 tabular-nums mb-1.5">{value}</p>

      {change !== undefined && (
        <div className="flex items-center gap-1.5">
          <div className={cn('flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-full', isPositive ? 'bg-emerald-50 text-emerald-600' : isNegative ? 'bg-red-50 text-red-500' : 'bg-slate-100 text-slate-500')}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {isPositive && '+'}{change}%
          </div>
          {changeLabel && <span className="text-xs text-slate-400">{changeLabel}</span>}
        </div>
      )}
    </div>
  );
}