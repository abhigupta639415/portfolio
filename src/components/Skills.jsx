import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { skillsData } from '../data/portfolioData';

const PLATE = {
  interface: ['#FFB72B', '#B87A06', '#06282B'],
  server: ['#FF6F9F', '#B8336A', '#06282B'],
  ai: ['#B9A8FF', '#6C58C9', '#06282B'],
  data: ['#62E3BF', '#1F9476', '#06282B'],
  base: ['var(--base-plate)', 'var(--base-edge)', 'var(--ink)'],
};

function Band({ group, index }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 1.05', 'start 0.6'] });
  // Bands slide in from alternate sides and line up into one stack.
  const x = useTransform(scrollYProgress, [0, 1], [index % 2 ? '38%' : '-38%', '0%']);
  const [fill, edge, text] = PLATE[group.layer];

  return (
    <div ref={ref}>
      <motion.div
        className="grid items-baseline gap-x-8 gap-y-2 rounded-2xl px-6 py-6 sm:px-9 md:grid-cols-[15rem_1fr] md:py-7"
        style={{ x: reduced ? 0 : x, background: fill, color: text, boxShadow: `0 9px 0 ${edge}` }}
      >
        <h3 className="display text-[1.35rem] !leading-tight sm:text-2xl">{group.name}</h3>
        <ul className="flex flex-wrap gap-x-7 gap-y-1 text-lg font-medium sm:text-xl">
          {group.skills.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="overflow-x-clip pt-24 sm:pt-32">
      <div className="wrap">
        <h2 className="section-title">Skills, layer by layer</h2>
        <div className="mt-12 space-y-5">
          {skillsData.map((g, i) => (
            <Band key={g.name} group={g} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
