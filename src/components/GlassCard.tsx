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
      initial={{ opacity: 0, y: 16, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 22,
        delay,
      }}
      whileHover={
        hover
          ? {
              y: -4,
              scale: 1.01,
              transition: { type: 'spring', stiffness: 360, damping: 20 },
            }
          : undefined
      }
      className={cn(
        'liquid-glass rounded-3xl p-6 transition-shadow duration-300 transform-gpu',
        hover && 'hover:shadow-[0_18px_42px_-16px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,1)]',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
