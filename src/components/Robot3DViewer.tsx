import { Component, ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import Spline from '@splinetool/react-spline';

const SPLINE_SCENE_URL = 'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode';
const LOCAL_WASM_PATH = '/spline-wasm';

interface SplineAppLike {
  play?: () => void;
  stop?: () => void;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  onError?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Isolates async WASM / WebGL / scene load failures thrown by @splinetool/react-spline
 * so the portfolio falls back to the clean vector robot silhouette without crashing.
 */
class SplineErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

interface Robot3DViewerProps {
  className?: string;
}

/**
 * Clean 3D Robot Viewer embedded directly on a pure white surface.
 * - Shows a crisp lightweight robot silhouette immediately at t=0ms (zero blank void or spinner)
 * - Serves Spline WASM files locally from /spline-wasm so external CDN timeouts cannot block load
 * - Defers WebGL/WASM mount by 2 animation frames so Hero paint & page transition stay smooth
 * - Pauses Spline's render loop off-screen via IntersectionObserver to prevent scroll jitter
 */
export default function Robot3DViewer({ className = '' }: Robot3DViewerProps) {
  const [shouldMountSpline, setShouldMountSpline] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [splineFailed, setSplineFailed] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const splineAppRef = useRef<SplineAppLike | null>(null);

  useEffect(() => {
    let raf1 = 0;
    let raf2 = 0;
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setShouldMountSpline(true);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const app = splineAppRef.current;
        if (!app) return;
        if (entry.isIntersecting) {
          app.play?.();
        } else {
          app.stop?.();
        }
      },
      { rootMargin: '120px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleLoad = useCallback((splineApp?: SplineAppLike) => {
    if (splineApp) {
      splineAppRef.current = splineApp;
    }
    setIsLoaded(true);

    const canvas = containerRef.current?.querySelector('canvas');
    if (canvas) {
      canvas.style.touchAction = 'pan-y';
      canvas.style.background = 'transparent';
    }
  }, []);

  const handleSplineError = useCallback(() => {
    setSplineFailed(true);
    setIsLoaded(false);
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ contain: 'layout style paint', touchAction: 'pan-y' }}
      className={`relative w-full h-[350px] sm:h-[490px] lg:h-[600px] select-none flex items-center justify-center bg-transparent overflow-visible ${className}`}
    >
      {/* Instant zero-latency minimalist silhouette visible until WebGL canvas paints (or on fallback) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 motion-reduce:transition-none ${
          isLoaded && !splineFailed ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <svg
          viewBox="0 0 220 260"
          className="w-44 h-52 sm:w-56 sm:h-64 text-slate-200"
          fill="none"
        >
          <line x1="110" y1="18" x2="110" y2="38" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <circle cx="110" cy="14" r="5" fill="currentColor" />
          <rect x="60" y="38" width="100" height="72" rx="22" stroke="currentColor" strokeWidth="3" />
          <rect x="76" y="56" width="68" height="32" rx="14" fill="currentColor" fillOpacity="0.22" />
          <circle cx="94" cy="72" r="5" fill="currentColor" />
          <circle cx="126" cy="72" r="5" fill="currentColor" />
          <rect x="52" y="122" width="116" height="92" rx="28" stroke="currentColor" strokeWidth="3" />
          <circle cx="110" cy="166" r="14" stroke="currentColor" strokeWidth="2.5" strokeOpacity="0.6" />
          <rect x="26" y="132" width="18" height="58" rx="9" stroke="currentColor" strokeWidth="2.5" />
          <rect x="176" y="132" width="18" height="58" rx="9" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </div>

      {!splineFailed && (
        <div
          className={`w-full h-full relative z-10 transition-opacity duration-200 motion-reduce:transition-none ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {shouldMountSpline && (
            <SplineErrorBoundary onError={handleSplineError}>
              <Spline
                scene={SPLINE_SCENE_URL}
                wasmPath={LOCAL_WASM_PATH}
                className="w-full h-full pointer-events-auto"
                htmlContentMode="sandbox"
                onLoad={handleLoad}
              />
            </SplineErrorBoundary>
          )}
          {/* Soft bottom fade so the robot model blends seamlessly into white */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-14 bg-gradient-to-t from-white via-white/80 to-transparent"
          />
        </div>
      )}
    </div>
  );
}
