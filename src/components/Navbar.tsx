import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAVIGATION } from '@/src/constants';
import { prefetchRoute } from '@/src/App';
import { cn } from '@/src/lib/utils';

const SPRINKLES = [
  { left: '7%', top: '22%', size: 'w-1.5 h-1.5', color: 'bg-pink-400', dur: '2.8s', delay: '0s' },
  { left: '16%', top: '76%', size: 'w-1 h-1', color: 'bg-amber-400', dur: '3.4s', delay: '0.5s' },
  { left: '29%', top: '14%', size: 'w-1.5 h-1.5', color: 'bg-rose-400', dur: '3.1s', delay: '1.1s' },
  { left: '42%', top: '84%', size: 'w-1 h-1', color: 'bg-emerald-400', dur: '2.9s', delay: '0.3s' },
  { left: '56%', top: '12%', size: 'w-1.5 h-1.5', color: 'bg-yellow-400', dur: '3.6s', delay: '0.9s' },
  { left: '68%', top: '82%', size: 'w-1 h-1', color: 'bg-sky-400', dur: '2.7s', delay: '0.4s' },
  { left: '81%', top: '18%', size: 'w-1.5 h-1.5', color: 'bg-blue-400', dur: '3.3s', delay: '1.3s' },
  { left: '92%', top: '72%', size: 'w-1 h-1', color: 'bg-pink-400', dur: '3.0s', delay: '0.7s' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const mainNav = NAVIGATION.filter((item) => item.path !== '/contact');

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="container mx-auto px-3 sm:px-6 pt-2 sm:pt-3 pb-2 relative">
        <div className="pointer-events-auto relative mx-auto max-w-[305px] sm:max-w-[620px] lg:max-w-[798px]">
          {/* Subtle tight rainbow aura + shining sprinkles strictly hugging the slim pill */}
          <div
            aria-hidden="true"
            className="header-rainbow-aura pointer-events-none absolute -inset-x-0.5 -inset-y-0.5 rounded-full blur-md"
          />

          <div aria-hidden="true" className="pointer-events-none absolute -inset-1 sm:-inset-1.5 overflow-visible">
            {SPRINKLES.map((s, idx) => (
              <span
                key={idx}
                className={cn('sprinkle-dot absolute rounded-full', s.size, s.color)}
                style={
                  {
                    left: s.left,
                    top: s.top,
                    '--dur': s.dur,
                    '--delay': s.delay,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          <nav
            aria-label="Primary navigation"
            className="liquid-nav-pill relative flex items-center justify-between gap-1.5 rounded-full px-2 sm:px-3 py-1"
          >
            <Link
              to="/"
              className="px-2.5 sm:px-3 py-1 rounded-full font-display font-bold text-[13px] sm:text-sm text-slate-950 tracking-tight whitespace-nowrap hover:bg-white/80 transition-colors duration-200"
            >
              Zunnorain Ali
            </Link>

            {/* Desktop Liquid-Glass Pill Navigation */}
            <div className="hidden lg:flex items-center gap-0.5 rounded-full bg-slate-100/70 border border-white/90 p-0.5">
              {mainNav.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onMouseEnter={() => prefetchRoute(item.path)}
                    onFocus={() => prefetchRoute(item.path)}
                    className={cn(
                      'relative px-3 py-1 rounded-full text-xs sm:text-[13px] font-medium transition-colors duration-200 whitespace-nowrap',
                      isActive ? 'text-white' : 'text-slate-600 hover:text-slate-950'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="header-pill-active"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 22,
                          mass: 0.55,
                        }}
                        className="absolute inset-0 rounded-full bg-slate-950 shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{item.name}</span>
                  </Link>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center">
              <Link
                to="/contact"
                onMouseEnter={() => prefetchRoute('/contact')}
                onFocus={() => prefetchRoute('/contact')}
                className={cn(
                  'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs sm:text-[13px] font-semibold transition-[transform,background-color] duration-200 whitespace-nowrap shadow-xs active:scale-95',
                  pathname === '/contact'
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-950 text-white hover:bg-slate-800'
                )}
              >
                <span>Contact</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>

            {/* Mobile Menu Liquid Pill Toggle */}
            <button
              type="button"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/95 border border-slate-200/80 text-slate-900 shadow-2xs active:scale-95 transition-transform"
            >
              {isOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            </button>
          </nav>
        </div>

        {/* Mobile Liquid Glass Pill Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24, mass: 0.65 }}
              className="pointer-events-auto lg:hidden mx-auto max-w-[305px] sm:max-w-[620px] mt-2 rounded-3xl liquid-nav-pill p-2.5 origin-top shadow-lg"
            >
              <div className="flex flex-col gap-1">
                {NAVIGATION.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onTouchStart={() => prefetchRoute(item.path)}
                      className={cn(
                        'px-4 py-3 rounded-full text-sm font-medium transition-colors flex items-center justify-between active:scale-[0.99]',
                        isActive
                          ? 'bg-slate-950 text-white'
                          : 'text-slate-700 hover:bg-white/80 hover:text-slate-950'
                      )}
                    >
                      <span>{item.name}</span>
                      {item.path === '/contact' && <ArrowUpRight className="w-4 h-4" />}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
