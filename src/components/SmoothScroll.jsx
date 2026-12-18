import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      infinite: false,
    });

    lenisRef.current = lenis;
    window.lenis = lenis;

    let rafId = null;
    let isActive = true;

    const raf = (time) => {
      if (!isActive) return;
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    const startLoop = () => {
      if (rafId !== null || !isActive) return;
      rafId = requestAnimationFrame(raf);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    startLoop();

    // Pause Lenis when a modal locks body scroll
    const observer = new MutationObserver(() => {
      if (document.body.style.overflow === 'hidden') {
        lenis.stop();
      } else {
        lenis.start();
      }
    });

    observer.observe(document.body, { attributes: true, attributeFilter: ['style'] });

    return () => {
      isActive = false;
      stopLoop();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      observer.disconnect();
      lenis.destroy();
      window.lenis = null;
    };
  }, []);

  return <>{children}</>;
}
