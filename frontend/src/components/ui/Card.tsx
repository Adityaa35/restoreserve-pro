import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddings = { none: '', sm: 'p-4', md: 'p-5', lg: 'p-6' };

export default function Card({ children, className, hover, padding = 'md' }: CardProps) {
  return (
    <div className={cn(
      'bg-white rounded-2xl border border-slate-100 shadow-card',
      paddings[padding],
      hover && 'transition-all duration-300 hover:shadow-elevated hover:-translate-y-0.5 cursor-pointer',
      className
    )}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('flex items-center justify-between mb-4', className)}>{children}</div>;
}

export function CardTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h3 className={cn('text-sm font-bold text-slate-900', className)}>{children}</h3>;
}