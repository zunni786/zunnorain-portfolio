import { CERTIFIED_BRANDS, PRACTICAL_COURSES } from '@/src/constants';

/**
 * Clean, zero-lag brand marquee for Certified & Trained With platforms
 * (displaying pure brand names only without cluttering subtitles or heavy blurs).
 */
export default function CertifiedMarquee() {
  const trackItems = [...CERTIFIED_BRANDS, ...CERTIFIED_BRANDS];

  return (
    <section className="bg-white py-6 space-y-6">
      <div className="container mx-auto px-6 max-w-6xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
          Certified &amp; Trained With
        </p>
      </div>

      <div
        className="brand-marquee relative mx-auto max-w-5xl overflow-hidden py-2"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
        }}
      >
        <div className="brand-marquee-track gap-4">
          {trackItems.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="liquid-glass rounded-full px-6 py-3 flex items-center gap-2.5 shrink-0"
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: brand.accent }}
              />
              <span className="text-sm sm:text-base font-display font-bold text-slate-900 tracking-tight whitespace-nowrap">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Practical Courses */}
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PRACTICAL_COURSES.map((course) => (
            <div
              key={course.mentor}
              className="liquid-glass rounded-3xl sm:rounded-full px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3 sm:gap-4"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Practical Course
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-950 leading-snug">
                  {course.title}
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-slate-950 text-white px-3 py-1 text-[11px] font-semibold whitespace-nowrap">
                {course.mentor}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
