import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { statement } from '../data/portfolioData';

function Word({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export default function Statement() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = statement.split(' ');

  return (
    <section className="wrap py-24 sm:py-36">
      <p
        ref={ref}
        className="display max-w-[22ch] text-[clamp(1.9rem,5.4vw,4.25rem)] !leading-[1.08] sm:max-w-none"
      >
        {reduced
          ? statement
          : words.map((w, i) => (
              <Word
                key={i}
                progress={scrollYProgress}
                range={[i / words.length, Math.min(1, (i + 2) / words.length)]}
              >
                {w}
              </Word>
            ))}
      </p>
    </section>
  );
}
