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
      {/* Header-only rainbow shining glow behind the liquid-glass pill bar */}
      <div
        aria-hidden="true"
        className="header-rainbow-mask pointer-events-none absolute inset-x-0 top-0 h-32 overflow-hidden"
      >
        <div className="relative mx-auto max-w-5xl h-full flex items-start justify-center pt-1.5">
          <div className="header-rainbow-glow w-[96%] max-w-5xl h-20 rounded-full blur-xl opacity-85" />
          <div className="header-rainbow-sheen absolute top-1 w-80 h-16 rounded-full blur-xl" />
          <div className="absolute top-1 left-[8%] w-40 h-14 rounded-full bg-rose-500/45 blur-2xl" />
          <div className="absolute top-1 left-[23%] w-40 h-14 rounded-full bg-pink-500/50 blur-2xl" />
          <div className="absolute top-1 left-[40%] w-40 h-14 rounded-full bg-yellow-300/55 blur-2xl" />
          <div className="absolute top-1 right-[36%] w-40 h-14 rounded-full bg-emerald-400/48 blur-2xl" />
          <div className="absolute top-1 right-[20%] w-40 h-14 rounded-full bg-sky-400/55 blur-2xl" />
          <div className="absolute top-1 right-[7%] w-40 h-14 rounded-full bg-blue-500/48 blur-2xl" />
        </div>
      </div>

      {/* Centered Liquid Glass Pill Navbar */}
      <div className="container mx-auto px-4 sm:px-6 pt-4 pb-3 relative">
        <div className="pointer-events-auto relative mx-auto max-w-5xl">
          {/* Luminous rainbow halo hugging the glass pill */}
          <div
            aria-hidden="true"
            className="header-rainbow-glow absolute -inset-[2px] rounded-full opacity-75 blur-[6px]"
          />

          <nav
            aria-label="Primary navigation"
            className="liquid-nav-pill relative flex items-center justify-between gap-2 rounded-full px-3 sm:px-4 py-2"
          >
            <Link
              to="/"
              className="px-3.5 py-1.5 rounded-full font-display font-bold text-sm sm:text-base text-slate-950 tracking-tight whitespace-nowrap hover:bg-white/70 transition-all duration-300"
            >
              Zunnorain Ali
            </Link>

            {/* Desktop Liquid-Glass Pill Navigation */}
            <div className="hidden lg:flex items-center gap-1 rounded-full bg-white/45 backdrop-blur-md border border-white/80 p-1 shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)]">
              {mainNav.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      'relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-300 whitespace-nowrap',
                      isActive ? 'text-white' : 'text-slate-600 hover:text-slate-950'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="header-pill-active"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 26,
                          mass: 0.7,
                        }}
                        className="absolute inset-0 rounded-full bg-slate-950 shadow-[0_4px_12px_rgba(15,23,42,0.22)]"
                      />
                    )}
                    <span className="relative z-10">{item.name}</span>
                  </Link>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96, scaleX: 1.03, scaleY: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              >
                <Link
                  to="/contact"
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shadow-sm',
                    pathname === '/contact'
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-950 text-white hover:bg-slate-800'
                  )}
                >
                  <span>Contact</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            </div>

            {/* Mobile Menu Liquid Pill Toggle */}
            <motion.button
              type="button"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              whileTap={{ scale: 0.92 }}
              onClick={() => setIsOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/75 backdrop-blur-md border border-white/90 text-slate-900 shadow-xs"
            >
              {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </motion.button>
          </nav>
        </div>

        {/* Mobile Liquid Glass Pill Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.96, scaleY: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1, scaleY: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96, scaleY: 0.94 }}
              transition={{ type: 'spring', stiffness: 340, damping: 25 }}
              className="pointer-events-auto lg:hidden mx-auto max-w-5xl mt-2.5 rounded-3xl liquid-nav-pill p-3 origin-top"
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
