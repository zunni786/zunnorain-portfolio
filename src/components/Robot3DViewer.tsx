import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';

const SPLINE_SCENE_URL = 'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface Robot3DViewerProps {
  className?: string;
}

/**
 * Clean 3D Robot Viewer embedded on a pure white surface.
 * Uses touch-action: pan-y so vertical scrolling on mobile is never trapped
 * over the WebGL canvas, and defers shader mount briefly for 60/120fps transitions.
 */
export default function Robot3DViewer({ className = '' }: Robot3DViewerProps) {
  const [shouldMountSpline, setShouldMountSpline] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'fetch' in window) {
      fetch(SPLINE_SCENE_URL, {
        mode: 'cors',
        credentials: 'omit',
      }).catch(() => {});
    }

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const timer = window.setTimeout(() => {
      setShouldMountSpline(true);
    }, isMobile ? 260 : 180);

    return () => window.clearTimeout(timer);
  }, []);

  const handleLoad = useCallback(() => {
    setIsLoaded(true);

    const canvas = containerRef.current?.querySelector('canvas');
    if (canvas) {
      canvas.style.willChange = 'transform';
      canvas.style.touchAction = 'pan-y';
      canvas.style.background = 'transparent';
    }
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ contain: 'layout style paint', touchAction: 'pan-y' }}
      className={`relative w-full h-[350px] sm:h-[490px] lg:h-[600px] select-none flex items-center justify-center bg-transparent overflow-visible ${className}`}
    >
      {shouldMountSpline && (
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="w-full h-full flex items-center justify-center pointer-events-none"
            >
              <div className="w-7 h-7 rounded-full border-2 border-slate-200 border-t-slate-900 animate-spin" />
            </div>
          }
        >
          <div
            className={`w-full h-full relative z-10 transition-opacity duration-500 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Spline
              scene={SPLINE_SCENE_URL}
              className="w-full h-full pointer-events-auto"
              htmlContentMode="sandbox"
              onLoad={handleLoad}
            />
            {/* Soft bottom fade so the robot model blends seamlessly into white */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 sm:h-14 bg-gradient-to-t from-white via-white/80 to-transparent"
            />
          </div>
        </Suspense>
      )}
    </div>
  );
}
