import ScrollReveal from '@/src/components/ScrollReveal';
import { cn } from '@/src/lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Clean typography-led section heading without AI-slop eyebrow pills or status dots.
 * Renders an optional sentence-case subtitle beneath the heading only when provided.
 */
export default function SectionHeading({
  title,
  subtitle,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-7 sm:mb-10 md:mb-12 space-y-2',
        align === 'center' ? 'text-center mx-auto max-w-2xl' : 'text-left',
        className
      )}
    >
      <ScrollReveal variant="up">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-950 tracking-tight">
          {title}
        </h2>
      </ScrollReveal>
      {subtitle && (
        <ScrollReveal delay={0.05} variant="fade">
          <p className="text-sm sm:text-base text-slate-600">
            {subtitle}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}
