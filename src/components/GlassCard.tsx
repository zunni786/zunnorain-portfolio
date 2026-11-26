import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
  key?: any;
}

export default function GlassCard({ children, className, hover = true, delay = 0 }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={hover ? { y: -3 } : undefined}
      className={cn(
        'glass-panel rounded-2xl p-6 transition-all duration-200',
        hover && 'hover:border-slate-300 hover:shadow-md',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
