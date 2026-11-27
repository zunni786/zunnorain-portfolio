import { CERTIFIED_BRANDS, PRACTICAL_COURSES } from '@/src/constants';
import ScrollReveal from '@/src/components/ScrollReveal';

/**
 * Clean, zero-lag brand marquee for Certified & Trained With platforms
 * plus prominent Practical Courses section featuring Amit Tiwari's Advanced SEO, GEO, AEO & LLM Course.
 */
export default function CertifiedMarquee() {
  const trackItems = [...CERTIFIED_BRANDS, ...CERTIFIED_BRANDS];
  const featuredCourse = PRACTICAL_COURSES.find((c) => c.featured);
  const otherCourses = PRACTICAL_COURSES.filter((c) => !c.featured);

  return (
    <section className="bg-white py-4 sm:py-6 space-y-6 sm:space-y-8">
      <ScrollReveal variant="fade" className="container mx-auto px-4 sm:px-6 max-w-6xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
          Certified &amp; Trained With
        </p>
      </ScrollReveal>

      <ScrollReveal variant="scale">
        <div
          className="brand-marquee relative mx-auto max-w-5xl overflow-hidden py-1.5 sm:py-2"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)',
          }}
        >
          <div className="brand-marquee-track gap-3 sm:gap-4">
            {trackItems.map((brand, idx) => (
              <div
                key={`${brand.name}-${idx}`}
                className="liquid-glass rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center gap-2 sm:gap-2.5 shrink-0"
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: brand.accent }}
                />
                <span className="text-xs sm:text-base font-display font-bold text-slate-900 tracking-tight whitespace-nowrap">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* Practical Courses — Featured Amit Tiwari Card + Secondary Courses */}
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl space-y-3.5 sm:space-y-4">
        {featuredCourse && (
          <ScrollReveal variant="up">
            <div className="relative overflow-hidden rounded-3xl border border-slate-900/10 bg-[linear-gradient(135deg,#ffffff_0%,#f8fafc_60%,#f0f9ff_100%)] p-5 sm:p-6 shadow-[0_14px_38px_-14px_rgba(2,132,199,0.16),inset_0_1px_0_#ffffff] transition-transform duration-300 hover:-translate-y-0.5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                      Featured Practical Course
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      SEO · GEO · AEO · LLM
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-display font-bold text-slate-950 leading-snug">
                    {featuredCourse.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                    {featuredCourse.focus}
                  </p>
                </div>
                <span className="self-start sm:self-center shrink-0 rounded-full bg-slate-950 text-white px-4 py-2 text-xs font-bold tracking-tight shadow-sm whitespace-nowrap">
                  {featuredCourse.mentor}
                </span>
              </div>
            </div>
          </ScrollReveal>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {otherCourses.map((course, idx) => (
            <ScrollReveal key={course.mentor} delay={idx * 0.08} variant="up">
              <div className="liquid-glass rounded-3xl sm:rounded-full px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3 sm:gap-4 transition-transform duration-200 hover:-translate-y-0.5 h-full">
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
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
