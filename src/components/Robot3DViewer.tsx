import { useCallback, useEffect, useRef, useState } from 'react';
import Spline from '@splinetool/react-spline';

const SPLINE_SCENE_URL = 'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode';

interface Robot3DViewerProps {
  className?: string;
}

/**
 * Clean 3D Robot Viewer embedded directly on a pure white surface.
 * Loads Spline eagerly with zero artificial mount delay and zero blocking spinner
 * so the interactive 3D scene appears as fast as network & WebGL compile allow.
 */
export default function Robot3DViewer({ className = '' }: Robot3DViewerProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = containerRef.current?.querySelector('canvas');
    if (canvas) {
      canvas.style.willChange = 'transform';
      canvas.style.touchAction = 'pan-y';
      canvas.style.background = 'transparent';
    }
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
      <div
        className={`w-full h-full relative z-10 transition-opacity duration-200 motion-reduce:transition-none ${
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
    </div>
  );
}
