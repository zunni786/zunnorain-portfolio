import { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './Navbar';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
}

const JELLY_EASE = [0.22, 1.18, 0.36, 1] as const;

export default function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="relative min-h-screen flex flex-col bg-white text-slate-900 overflow-x-clip">
      <Navbar />
      <main className="flex-grow pt-24 sm:pt-28 bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 18, scale: 0.985, scaleY: 0.975 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              scaleY: 1,
              transition: {
                opacity: { duration: 0.28, ease: 'easeOut' },
                y: { type: 'spring', stiffness: 260, damping: 20, mass: 0.72 },
                scale: { type: 'spring', stiffness: 280, damping: 18, mass: 0.65 },
                scaleY: { duration: 0.42, ease: JELLY_EASE },
              },
            }}
            exit={{
              opacity: 0,
              y: -10,
              scale: 0.988,
              scaleY: 0.985,
              transition: { duration: 0.18, ease: 'easeIn' },
            }}
            className="transform-gpu origin-top will-change-transform"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />

      {/* Liquid WhatsApp Floating Action */}
      <motion.div
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92, scaleX: 1.06, scaleY: 0.94 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        className="fixed bottom-6 right-6 z-40 w-13 h-13"
      >
        <a
          href="https://wa.me/923256186169"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message on WhatsApp"
          className="flex h-full w-full items-center justify-center rounded-full bg-[#25D366]/95 backdrop-blur-md border border-white/50 text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.5)] hover:bg-[#1ebe57] transition-colors"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="block">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
          </svg>
        </a>
      </motion.div>
    </div>
  );
}
