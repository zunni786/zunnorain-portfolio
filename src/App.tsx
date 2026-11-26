import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';

export const routeLoaders = {
  '/about': () => import('./pages/About'),
  '/services': () => import('./pages/Services'),
  '/case-studies': () => import('./pages/CaseStudies'),
  '/results': () => import('./pages/Results'),
  '/contact': () => import('./pages/Contact'),
};

const About = lazy(routeLoaders['/about']);
const Services = lazy(routeLoaders['/services']);
const CaseStudies = lazy(routeLoaders['/case-studies']);
const Results = lazy(routeLoaders['/results']);
const Contact = lazy(routeLoaders['/contact']);

export function prefetchRoute(path: string) {
  const loader = routeLoaders[path as keyof typeof routeLoaders];
  if (loader) {
    loader().catch(() => {});
  }
}

function RouteLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white">
      <div className="w-7 h-7 rounded-full border-2 border-slate-200 border-t-slate-900 animate-spin" />
    </div>
  );
}

export default function App() {
  // Warm secondary route chunks gently after initial Hero paint so tab switching is instant
  useEffect(() => {
    const warmAll = () => {
      Object.values(routeLoaders).forEach((load) => {
        load().catch(() => {});
      });
    };
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(warmAll, { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(warmAll, 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Router>
      <Layout>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/results" element={<Results />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}
