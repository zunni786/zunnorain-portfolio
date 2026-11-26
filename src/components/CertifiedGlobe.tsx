import { ORBIT_CREDENTIALS, PRACTICAL_COURSES } from '@/src/constants';

/**
 * Half-visible circular globe orbital showcase for certifications & practical courses.
 * Uses pure GPU-composited CSS transforms (`orbitSpin` + `orbitCounterSpin`) for 60fps
 * continuous rotation with zero layout shift (0 CLS).
 */
export default function CertifiedGlobe() {
  const count = ORBIT_CREDENTIALS.length;

  return (
    <section className="orbit-stage relative bg-white pt-4 pb-6 overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl text-center space-y-2 mb-2">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
          Certified &amp; Trained With
        </p>
        <p className="text-sm text-slate-500">
          Industry platforms &amp; practical hands-on mentorship
        </p>
      </div>

      {/* Half-in / Half-out Circular Globe Stage */}
      <div
        className="relative mx-auto w-full max-w-5xl h-[250px] sm:h-[300px] md:h-[340px] overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
      >
        {/* Circle positioned so top semicircle sits inside view and lower semicircle extends outside */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[56px] sm:top-[64px] md:top-[72px] w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] md:w-[680px] md:h-[680px]">
          {/* Liquid-glass globe dome */}
          <div
            aria-hidden="true"
            className="absolute inset-4 sm:inset-6 rounded-full border border-slate-200/80 bg-[radial-gradient(circle_at_50%_18%,rgba(255,255,255,0.98)_0%,rgba(241,245,249,0.75)_45%,rgba(226,232,240,0.3)_100%)] backdrop-blur-2xl shadow-[inset_0_2px_32px_rgba(255,255,255,1),0_-14px_48px_-20px_rgba(15,23,42,0.1)]"
          >
            {/* Subtle globe meridian lines */}
            <div className="absolute inset-y-2 left-1/2 -translate-x-1/2 w-[56%] rounded-[100%] border border-slate-200/60" />
            <div className="absolute inset-y-4 left-1/2 -translate-x-1/2 w-[26%] rounded-[100%] border border-slate-200/50" />
            <div className="absolute inset-x-4 top-[26%] h-[1px] bg-gradient-to-r from-transparent via-slate-200/80 to-transparent" />
            <div className="absolute inset-x-8 top-[46%] h-[1px] bg-gradient-to-r from-transparent via-slate-200/60 to-transparent" />
          </div>

          {/* Outer orbital track */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-dashed border-slate-300/75"
          />

          {/* Continuously rotating orbital badges */}
          <div className="orbit-rotator absolute inset-0">
            {ORBIT_CREDENTIALS.map((item, idx) => {
              const angle = (360 / count) * idx;
              return (
                <div
                  key={`${item.name}-${idx}`}
                  className="absolute inset-0 pointer-events-none"
                  style={{ transform: `rotate(${angle}deg)` }}
                >
                  <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
                    style={{ transform: `rotate(${-angle}deg)` }}
                  >
                    <div className="orbit-counter">
                      <div className="liquid-glass rounded-full px-4 py-2 sm:px-5 sm:py-2.5 flex items-center gap-2 whitespace-nowrap shadow-[0_10px_28px_-10px_rgba(15,23,42,0.14)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-900 shrink-0" />
                        <span className="text-xs sm:text-sm font-display font-bold text-slate-950">
                          {item.name}
                        </span>
                        <span className="hidden sm:inline-block text-[10px] font-medium uppercase tracking-wider text-slate-500 border-l border-slate-200 pl-2">
                          {item.tag}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Soft bottom horizon fade into pure white */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/85 to-transparent"
        />
      </div>

      {/* Practical Courses Highlight */}
      <div className="container mx-auto px-6 max-w-4xl -mt-1 relative z-10">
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
