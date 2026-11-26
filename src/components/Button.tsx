import { ButtonHTMLAttributes, ReactNode } from 'react';
import { motion } from 'motion/react';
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
  children,
  className,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      'bg-slate-950 text-white hover:bg-slate-800 shadow-[0_8px_20px_-6px_rgba(15,23,42,0.35)]',
    secondary:
      'liquid-glass text-slate-900 hover:bg-white/95',
    outline:
      'bg-white/75 backdrop-blur-xl border border-slate-200/90 text-slate-900 hover:border-slate-900 hover:bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_14px_-4px_rgba(15,23,42,0.06)]',
    ghost: 'bg-transparent text-slate-700 hover:text-slate-950 hover:bg-slate-100/70',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm font-medium',
    md: 'px-6 py-3 text-sm font-semibold',
    lg: 'px-7 py-3.5 text-base font-semibold',
  };

  return (
    <motion.button
      whileHover={{ y: -1.5, scale: 1.02 }}
      whileTap={{ scale: 0.96, scaleX: 1.025, scaleY: 0.965 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={cn(
        'relative inline-flex items-center justify-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-slate-900/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transform-gpu',
        variants[variant],
        sizes[size],
        className
      )}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
}
