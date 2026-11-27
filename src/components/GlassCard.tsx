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
        'liquid-glass rounded-3xl p-5 sm:p-6 transition-[transform,box-shadow] duration-200',
        hover && 'glass-card-hover active:scale-[0.995]',
        className
      )}
    >
      {children}
    </div>
  );
}
