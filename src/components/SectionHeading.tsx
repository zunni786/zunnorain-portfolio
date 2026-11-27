import ScrollReveal from '@/src/components/ScrollReveal';
import { cn } from '@/src/lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-7 sm:mb-10 md:mb-12 space-y-2.5 sm:space-y-3',
        align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left',
        className
      )}
    >
      {subtitle && (
        <ScrollReveal variant="scale">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-50 via-indigo-50/70 to-emerald-50/70 border border-sky-200/70 px-3 sm:px-3.5 py-1 text-[10px] sm:text-[11px] font-bold tracking-[0.14em] sm:tracking-[0.16em] uppercase text-sky-800 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
            {subtitle}
          </span>
        </ScrollReveal>
      )}
      <ScrollReveal delay={0.06} variant="up">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-950 tracking-tight">
          {title}
        </h2>
      </ScrollReveal>
    </div>
  );
}
