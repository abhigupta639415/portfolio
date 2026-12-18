import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);

  const wrapperRef = useRef(null);
  const dotRef = useRef(null);
  const dotInnerRef = useRef(null);
  const ringRef = useRef(null);
  const ringInnerRef = useRef(null);

  useEffect(() => {
    const isPointerFine = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isPointerFine || prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const mousePos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let isVisible = false;
    let isHovered = false;
    let isClicked = false;
    let rafId = null;
    let isRunning = true;

    const applyVisualState = () => {
      if (wrapperRef.current) {
        wrapperRef.current.style.opacity = isVisible ? '1' : '0';
      }
      if (dotInnerRef.current) {
        const dotScale = isHovered ? 0 : isClicked ? 0.7 : 1;
        dotInnerRef.current.style.transform = `scale(${dotScale})`;
      }
      if (ringInnerRef.current) {
        const ringScale = isHovered ? 1.55 : isClicked ? 0.85 : 1;
        ringInnerRef.current.style.transform = `scale(${ringScale})`;
        ringInnerRef.current.style.backgroundColor = isHovered ? 'rgba(212, 175, 55, 0.12)' : 'transparent';
        ringInnerRef.current.style.borderColor = isHovered ? 'rgba(212, 175, 55, 0.95)' : 'rgba(212, 175, 55, 0.55)';
        ringInnerRef.current.style.boxShadow = isHovered ? '0 0 18px rgba(212, 175, 55, 0.28)' : 'none';
      }
    };

    const onMouseMove = (e) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
      if (!isVisible) {
        isVisible = true;
        ringPos.x = e.clientX;
        ringPos.y = e.clientY;
      }

      const target = e.target;
      isHovered = Boolean(
        target &&
          (target.closest('a') ||
            target.closest('button') ||
            target.closest('input') ||
            target.closest('textarea') ||
            target.closest('[role="button"]') ||
            target.closest('.interactive'))
      );
      applyVisualState();
    };

    const onMouseDown = () => {
      isClicked = true;
      applyVisualState();
    };

    const onMouseUp = () => {
      isClicked = false;
      applyVisualState();
    };

    const onMouseLeave = () => {
      isVisible = false;
      applyVisualState();
    };

    const onMouseEnter = () => {
      isVisible = true;
      applyVisualState();
    };

    const render = () => {
      if (!isRunning) return;
      ringPos.x += (mousePos.x - ringPos.x) * 0.18;
      ringPos.y += (mousePos.y - ringPos.y) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      }

      rafId = requestAnimationFrame(render);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (rafId === null && isRunning) {
        rafId = requestAnimationFrame(render);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('visibilitychange', handleVisibility);
    rafId = requestAnimationFrame(render);

    return () => {
      isRunning = false;
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={wrapperRef}
      className="fixed inset-0 pointer-events-none z-[9999] transition-opacity duration-300 opacity-0"
      aria-hidden="true"
    >
      {/* Center pinpoint dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 pointer-events-none"
        style={{ willChange: 'transform' }}
      >
        <div
          ref={dotInnerRef}
          className="w-2 h-2 rounded-full bg-[#C49A2C] dark:bg-[#D4AF37] transition-transform duration-150 ease-out"
        />
      </div>

      {/* Trailing inertial ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -ml-4 -mt-4 pointer-events-none"
        style={{ willChange: 'transform' }}
      >
        <div
          ref={ringInnerRef}
          className="w-8 h-8 rounded-full border border-[#D4AF37]/55 transition-all duration-200 ease-out"
        />
      </div>
    </div>
  );
}
