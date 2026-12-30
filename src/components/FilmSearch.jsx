import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const QUERY = 'a slow, funny film about two brothers on a road trip';

/* A drawing of how CineMind's search works, not a screenshot. */
export default function FilmSearch() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.5, once: true });
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduced) {
      setN(QUERY.length);
      return undefined;
    }
    const t = setInterval(() => {
      setN((v) => {
        if (v >= QUERY.length) clearInterval(t);
        return Math.min(QUERY.length, v + 1);
      });
    }, 42);
    return () => clearInterval(t);
  }, [inView, reduced]);

  const typed = n >= QUERY.length;
  const shapes = [
    <circle key="a" cx="50" cy="62" r="26" />,
    <path key="b" d="M10 100 50 40l40 60Z" />,
    <path key="c" d="M14 50h72v14H14zM14 76h72v14H14z" />,
    <path key="d" d="M50 34a30 30 0 0 1 0 60z M44 34a30 30 0 0 0 0 60z" />,
    <path key="e" d="M12 92c14-40 26 8 38-20s24-20 38-32v60H12z" />,
  ];
  const fills = ['#FFB72B', '#62E3BF', '#FF6F9F', '#B9A8FF', '#FFB72B'];

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Illustration: a film described in plain words turns into five suggestions"
      className="shot aspect-[1378/829] bg-petrol p-[6%] text-white"
    >
      <div className="flex min-h-[22%] items-center rounded-2xl bg-white px-[4%] py-[2.5%] text-[clamp(0.85rem,1.45vw,1.2rem)] font-medium leading-snug text-petrol">
        <span>
          {QUERY.slice(0, n)}
          <span className={`ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-petrol ${typed ? 'opacity-0' : ''}`} />
        </span>
      </div>
      <div className="mt-[6%] grid grid-cols-5 gap-[3%]">
        {shapes.map((shape, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 100 150"
            className="w-full"
            initial={false}
            animate={typed ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0.12, y: 24, rotate: -5 }}
            transition={{ type: 'spring', stiffness: 190, damping: 17, delay: typed ? 0.25 + i * 0.09 : 0 }}
          >
            <rect width="100" height="150" rx="10" fill={fills[i]} />
            <g fill="#06282B">{shape}</g>
            <rect x="14" y="120" width={[52, 66, 44, 60, 50][i]} height="8" rx="4" fill="#06282B" />
          </motion.svg>
        ))}
      </div>
    </div>
  );
}
