import React, { useRef, useEffect } from 'react';

/**
 * MagneticButton
 * Zero-rerender magnetic attraction using direct GPU transforms.
 * Automatically disabled on touch devices and when prefers-reduced-motion is set.
 */
export default function MagneticButton({
  children,
  className = '',
  magnetStrength = 0.28,
  radius = 52,
  onClick,
  ...props
}) {
  const btnRef = useRef(null);
  const canAnimate = useRef(false);

  useEffect(() => {
    const isPointerFine = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    canAnimate.current = isPointerFine && !prefersReducedMotion;
  }, []);

  const handleMouseMove = (e) => {
    const el = btnRef.current;
    if (!el || !canAnimate.current) return;

    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;
    const dist = Math.hypot(dx, dy);
    const activeDist = Math.max(rect.width, rect.height) / 2 + radius;

    if (dist < activeDist) {
      el.style.transition = 'transform 0.12s cubic-bezier(0.2, 0, 0, 1)';
      el.style.transform = `translate3d(${(dx * magnetStrength).toFixed(2)}px, ${(dy * magnetStrength).toFixed(2)}px, 0)`;
    }
  };

  const handleMouseLeave = () => {
    const el = btnRef.current;
    if (!el) return;
    el.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    el.style.transform = 'translate3d(0px, 0px, 0px)';
  };

  return (
    <div
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ willChange: 'transform' }}
      className={`inline-block ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
