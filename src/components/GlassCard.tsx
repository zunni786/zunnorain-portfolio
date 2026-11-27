import { ReactNode } from 'react';
import { cn } from '@/src/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
  key?: any;
}

export default function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <div
      className={cn(
        'liquid-glass rounded-3xl p-5 sm:p-6 transition-all duration-200',
        hover && 'hover:-translate-y-1 hover:shadow-[0_16px_38px_-14px_rgba(15,23,42,0.12)] active:scale-[0.995]',
        className
      )}
    >
      {children}
    </div>
  );
}
