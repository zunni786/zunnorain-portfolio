import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAVIGATION } from '@/src/constants';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const mainNav = NAVIGATION.filter((item) => item.path !== '/contact');

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Header-only rainbow shining glow behind the pill bar */}
      <div
        aria-hidden="true"
        className="header-rainbow-mask pointer-events-none absolute inset-x-0 top-0 h-32 overflow-hidden"
      >
        <div className="relative mx-auto max-w-5xl h-full flex items-start justify-center pt-1.5">
          <div className="header-rainbow-glow w-[96%] max-w-5xl h-20 rounded-full blur-xl opacity-85" />
          <div className="header-rainbow-sheen absolute top-1 w-80 h-16 rounded-full blur-xl" />
          {/* Multi-color rainbow blooms: red, pink, yellow, green, light blue, blue */}
          <div className="absolute top-1 left-[8%] w-40 h-14 rounded-full bg-rose-500/45 blur-2xl" />
          <div className="absolute top-1 left-[23%] w-40 h-14 rounded-full bg-pink-500/50 blur-2xl" />
          <div className="absolute top-1 left-[40%] w-40 h-14 rounded-full bg-yellow-300/55 blur-2xl" />
          <div className="absolute top-1 right-[36%] w-40 h-14 rounded-full bg-emerald-400/48 blur-2xl" />
          <div className="absolute top-1 right-[20%] w-40 h-14 rounded-full bg-sky-400/55 blur-2xl" />
          <div className="absolute top-1 right-[7%] w-40 h-14 rounded-full bg-blue-500/48 blur-2xl" />
        </div>
      </div>

      {/* Centered pill-shaped navbar */}
      <div className="container mx-auto px-4 sm:px-6 pt-4 pb-3 relative">
        <div className="pointer-events-auto relative mx-auto max-w-5xl">
          {/* Luminous rainbow halo hugging the pill */}
          <div
            aria-hidden="true"
            className="header-rainbow-glow absolute -inset-[2px] rounded-full opacity-75 blur-[6px]"
          />

          <nav
            aria-label="Primary navigation"
            className="relative flex items-center justify-between gap-2 rounded-full bg-white/92 backdrop-blur-xl px-3 sm:px-4 py-2 border border-white shadow-[0_10px_30px_-10px_rgba(15,23,42,0.14)]"
          >
            <Link
              to="/"
              className="px-3 py-1.5 rounded-full font-display font-bold text-sm sm:text-base text-slate-950 tracking-tight whitespace-nowrap hover:bg-slate-100/80 transition-colors"
            >
              Zunnorain Ali
            </Link>

            {/* Desktop Pill Navigation */}
            <div className="hidden lg:flex items-center gap-1 rounded-full bg-slate-100/75 p-1">
              {mainNav.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      'relative px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap',
                      isActive ? 'text-white' : 'text-slate-600 hover:text-slate-950'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="header-pill-active"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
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
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all whitespace-nowrap',
                  pathname === '/contact'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-slate-950 text-white hover:bg-slate-800'
                )}
              >
                <span>Contact</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Menu Pill Toggle */}
            <button
              type="button"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-slate-100 text-slate-900 hover:bg-slate-200 transition-colors"
            >
              {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </nav>
        </div>

        {/* Mobile Pill Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto lg:hidden mx-auto max-w-5xl mt-2.5 rounded-3xl bg-white/95 backdrop-blur-xl border border-slate-200/80 p-3 shadow-xl"
            >
              <div className="flex flex-col gap-1">
                {NAVIGATION.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={cn(
                        'px-4 py-2.5 rounded-full text-sm font-medium transition-colors flex items-center justify-between',
                        isActive
                          ? 'bg-slate-950 text-white'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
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
