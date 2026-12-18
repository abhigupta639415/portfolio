import React, { useRef, useEffect } from 'react';

/**
 * TiltCard
 * Zero-rerender 3D perspective tilt container with:
 * - perspective(1000px) rotateX / rotateY direct DOM transforms
 * - preserve-3d so child layers using translateZ() pop in depth
 * - cursor-following soft glare sheen
 * - animated gold glowing border halo on hover
 * - automatic disable on touch devices and prefers-reduced-motion
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 8,
  perspective = 1000,
  scaleOnHover = 1.015,
  liftZ = 16,
  showGlare = true,
  glareOpacity = 0.2,
  onClick,
  ...props
}) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const haloRef = useRef(null);
  const canTilt = useRef(false);
  const rafRef = useRef(null);

  useEffect(() => {
    const isPointerFine = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    canTilt.current = isPointerFine && !prefersReducedMotion;
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el || !canTilt.current) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const normX = (x / rect.width) * 2 - 1;
    const normY = (y / rect.height) * 2 - 1;
    const rotX = -normY * maxTilt;
    const rotY = normX * maxTilt;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.transition = 'transform 0.08s cubic-bezier(0.2, 0, 0, 1)';
      el.style.transform = `perspective(${perspective}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(${liftZ}px) scale(${scaleOnHover})`;
      if (showGlare && glareRef.current) {
        glareRef.current.style.opacity = String(glareOpacity);
        glareRef.current.style.background = `radial-gradient(circle 340px at ${px.toFixed(1)}% ${py.toFixed(1)}%, rgba(255, 255, 255, 0.36), rgba(212, 175, 55, 0.14) 45%, transparent 78%)`;
      }
    });
  };

  const handleMouseEnter = () => {
    if (!canTilt.current) return;
    if (haloRef.current) haloRef.current.style.opacity = '1';
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (el) {
      el.style.transition = 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)`;
    }
    if (glareRef.current) glareRef.current.style.opacity = '0';
    if (haloRef.current) haloRef.current.style.opacity = '0';
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) translateZ(0px)`,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
      className={`relative group ${className}`}
      {...props}
    >
      {/* Lift-off ambient gold halo */}
      <div
        ref={haloRef}
        className="absolute -inset-1.5 rounded-[inherit] transition-opacity duration-500 pointer-events-none -z-10 opacity-0"
        style={{
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.22) 0%, rgba(206, 137, 70, 0.08) 45%, transparent 75%)',
          filter: 'blur(18px)',
        }}
        aria-hidden="true"
      />

      {/* Main Content */}
      <div className="h-full" style={{ transform: 'translateZ(0px)', transformStyle: 'preserve-3d' }}>
        {children}
      </div>

      {/* Specular Glare Overlay */}
      {showGlare && (
        <div
          ref={glareRef}
          className="absolute inset-0 rounded-[inherit] pointer-events-none overflow-hidden transition-opacity duration-300 opacity-0"
          style={{ mixBlendMode: 'overlay' }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
