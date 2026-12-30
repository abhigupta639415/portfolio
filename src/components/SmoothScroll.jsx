import { useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: { offset: -88 } });
    // A dialog sets this attribute on <html> while it is open.
    const observer = new MutationObserver(() => {
      if (document.documentElement.hasAttribute('data-locked')) lenis.stop();
      else lenis.start();
    });
    observer.observe(document.documentElement, { attributeFilter: ['data-locked'] });

    return () => {
      observer.disconnect();
      lenis.destroy();
    };
  }, []);

  return null;
}
