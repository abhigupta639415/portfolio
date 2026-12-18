import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function CursorGlow() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [enabled, setEnabled] = useState(false);
  const glowRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const curPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const isPointerFine = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isPointerFine || prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    pos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    curPos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    let rafId = null;
    let isRunning = true;

    const onMouseMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
    };

    const render = () => {
      if (!isRunning) return;
      curPos.current.x += (pos.current.x - curPos.current.x) * 0.08;
      curPos.current.y += (pos.current.y - curPos.current.y) * 0.08;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${curPos.current.x}px, ${curPos.current.y}px, 0)`;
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
    document.addEventListener('visibilitychange', handleVisibility);
    rafId = requestAnimationFrame(render);

    return () => {
      isRunning = false;
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div
        ref={glowRef}
        className="fixed top-0 left-0 -ml-[260px] -mt-[260px] w-[520px] h-[520px] rounded-full pointer-events-none opacity-55 dark:opacity-50 transition-opacity duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, rgba(206, 137, 70, 0.04) 40%, transparent 72%)'
            : 'radial-gradient(circle, rgba(196, 154, 44, 0.08) 0%, rgba(206, 137, 70, 0.03) 40%, transparent 72%)',
          willChange: 'transform',
        }}
      />
    </div>
  );
}
