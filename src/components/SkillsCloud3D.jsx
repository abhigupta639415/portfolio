import React, { useEffect, useMemo, useRef, useState } from 'react';
import { skillsData } from '../data/portfolioData';

/**
 * Interactive 3D spherical tech cloud (Fibonacci lattice projection).
 * Lightweight (no extra library), pauses on tab hide & offscreen,
 * and falls back to a clean static badge grid under prefers-reduced-motion.
 */
export default function SkillsCloud3D({ activeCategory = 'all' }) {
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  const items = useMemo(() => {
    const entries = Object.entries(skillsData);
    const list = [];
    entries.forEach(([key, group]) => {
      group.skills.forEach((skill) => {
        list.push({
          label: skill,
          category: key,
          highlighted: activeCategory === 'all' || activeCategory === key,
        });
      });
    });

    const n = list.length || 1;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return list.map((item, i) => {
      const y = 1 - (i / Math.max(n - 1, 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        ...item,
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      };
    });
  }, [activeCategory]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const container = containerRef.current;
    if (!container) return;

    let angleY = 0;
    let angleX = 0.18;
    let velY = 0.0045;
    let velX = 0.0008;
    let isHovered = false;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = null;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      velY = nx * 0.018;
      velX = -ny * 0.012;
      isHovered = true;
    };

    const handleMouseLeave = () => {
      isHovered = false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onVisibility = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);
    container.addEventListener('mousemove', handleMouseMove, { passive: true });
    container.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      rafId = requestAnimationFrame(render);
      if (!isVisible || !isTabVisible) return;

      if (!isHovered) {
        velY += (0.0045 - velY) * 0.04;
        velX += (0.0006 - velX) * 0.04;
      }

      angleY += velY;
      angleX += velX;

      const sinY = Math.sin(angleY);
      const cosY = Math.cos(angleY);
      const sinX = Math.sin(angleX);
      const cosX = Math.cos(angleX);

      const radius = Math.min(container.clientWidth * 0.38, 178);
      const perspective = 560;

      for (let i = 0; i < items.length; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;
        const p = items[i];

        // Rotate around Y then X
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const scale = perspective / (perspective - z2 * radius);
        const tx = x1 * radius * scale;
        const ty = y2 * radius * 0.82 * scale;
        const depth = (z2 + 1) / 2; // 0 (back) -> 1 (front)

        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) translate(-50%, -50%) scale(${(0.72 + depth * 0.42).toFixed(3)})`;
        el.style.opacity = p.highlighted
          ? (0.38 + depth * 0.62).toFixed(2)
          : (0.12 + depth * 0.16).toFixed(2);
        el.style.zIndex = String(Math.round(depth * 100));
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [items, reducedMotion]);

  if (reducedMotion) {
    return (
      <div className="flex flex-wrap justify-center gap-2 p-6 rounded-2xl glass-surface border border-[#E7E3D8] dark:border-[#34332E]">
        {items.map((item) => (
          <span
            key={`${item.category}-${item.label}`}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono border ${
              item.highlighted
                ? 'bg-[#F4E8C1] dark:bg-[#29281F] text-[#171717] dark:text-[#F5F3EA] border-[#C49A2C]/40 dark:border-[#D4AF37]/40'
                : 'opacity-40 bg-[#FAFAF8] dark:bg-[#1D1D1A] text-[#66645F] border-[#E7E3D8] dark:border-[#34332E]'
            }`}
          >
            {item.label}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[300px] sm:h-[360px] rounded-2xl glass-surface border border-[#E7E3D8] dark:border-[#34332E] overflow-hidden flex items-center justify-center select-none"
      aria-label="Interactive 3D orbiting technology cloud"
    >
      {/* Subtle concentric orbital rings */}
      <div
        className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-[#C49A2C]/15 dark:border-[#D4AF37]/15 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute w-80 h-80 sm:w-96 sm:h-96 rounded-full border border-dashed border-[#CE8946]/15 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute w-40 h-40 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Sphere nodes */}
      <div className="relative w-0 h-0">
        {items.map((item, idx) => (
          <span
            key={`${item.category}-${item.label}`}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            style={{ willChange: 'transform, opacity' }}
            className={`absolute top-0 left-0 whitespace-nowrap px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono font-semibold border transition-colors duration-200 ${
              item.highlighted
                ? 'bg-[#FFFFFF]/90 dark:bg-[#1D1D1A]/90 text-[#171717] dark:text-[#F5F3EA] border-[#C49A2C]/45 dark:border-[#D4AF37]/50 shadow-[0_0_16px_rgba(212,175,55,0.14)]'
                : 'bg-[#FAFAF8]/60 dark:bg-[#171716]/60 text-[#66645F] dark:text-[#B7B4AA] border-[#E7E3D8] dark:border-[#34332E]'
            }`}
          >
            {item.label}
          </span>
        ))}
      </div>

      {/* Subtle interaction hint */}
      <div className="absolute bottom-3 left-4 text-[10px] font-mono text-[#66645F] dark:text-[#B7B4AA] bg-[#FFFFFF]/75 dark:bg-[#1D1D1A]/75 backdrop-blur-md px-2.5 py-1 rounded-lg border border-[#E7E3D8] dark:border-[#34332E] pointer-events-none">
        Move cursor to orbit 3D stack
      </div>
    </div>
  );
}
