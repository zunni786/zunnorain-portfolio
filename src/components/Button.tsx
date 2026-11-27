import { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/src/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  className?: string;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  children,
  className,
  ...props
}: ButtonProps) {
  const variants = {
    primary: 'bg-slate-950 text-white hover:bg-slate-800 shadow-sm',
    secondary: 'liquid-glass text-slate-900 hover:bg-white',
    outline: 'bg-white border border-slate-200/90 text-slate-900 hover:border-slate-900 hover:bg-slate-50 shadow-2xs',
    ghost: 'bg-transparent text-slate-700 hover:text-slate-950 hover:bg-slate-100/70',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm font-medium',
    md: 'px-6 py-3 text-sm font-semibold',
    lg: 'px-7 py-3.5 text-base font-semibold',
  };

  return (
    <button
      type={type}
      className={cn(
        'relative inline-flex items-center justify-center rounded-full whitespace-nowrap transition-[transform,background-color,border-color,color,box-shadow] duration-200 hover:-translate-y-0.5 active:scale-95 disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
