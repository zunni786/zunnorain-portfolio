import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';

export const routeLoaders = {
  '/about': () => import('./pages/About'),
  '/services': () => import('./pages/Services'),
  '/ai-tools': () => import('./pages/AiTools'),
  '/case-studies': () => import('./pages/CaseStudies'),
  '/results': () => import('./pages/Results'),
  '/contact': () => import('./pages/Contact'),
  '/privacy-policy': () => import('./pages/PrivacyPolicy'),
};

const About = lazy(routeLoaders['/about']);
const Services = lazy(routeLoaders['/services']);
const AiTools = lazy(routeLoaders['/ai-tools']);
const CaseStudies = lazy(routeLoaders['/case-studies']);
const Results = lazy(routeLoaders['/results']);
const Contact = lazy(routeLoaders['/contact']);
const PrivacyPolicy = lazy(routeLoaders['/privacy-policy']);

export function prefetchRoute(path: string) {
  const loader = routeLoaders[path as keyof typeof routeLoaders];
  if (loader) {
    loader().catch(() => {});
  }
}

function RouteLoader() {
  return <div className="min-h-[60vh] bg-white" aria-hidden="true" />;
}

export default function App() {
  // Warm secondary routes + Home analytics charts immediately once initial frame settles
  useEffect(() => {
    const warmAll = () => {
      import('./components/CaseStudyAnalyticsPanel').catch(() => {});
      Object.values(routeLoaders).forEach((load) => {
        load().catch(() => {});
      });
    };
    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(warmAll, { timeout: 900 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(warmAll, 350);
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
            <Route path="/ai-tools" element={<AiTools />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/results" element={<Results />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}
