import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { experienceData, projectsData } from '../data/portfolioData';
import { durationLabel, monthIndex, rangeLabel } from '../lib/dates';

const FROM = monthIndex('2025-01');
const all = [...experienceData, ...projectsData];
const COLS = Math.max(...all.map((x) => monthIndex(x.end))) - FROM + 1;
const PROJECT_FILL = { nutrigenie: '#FF6F9F', civiccare: '#FFB72B', 'cinemind-ai': '#B9A8FF' };

function Bar({ item, label, fill, thin, dim, progress, order }) {
  const from = monthIndex(item.start) - FROM;
  const span = monthIndex(item.end) - monthIndex(item.start) + 1;
  const scaleX = useTransform(progress, [order * 0.1, order * 0.1 + 0.45], [0, 1]);
  const labelOpacity = useTransform(progress, [order * 0.1 + 0.2, order * 0.1 + 0.45], [0, 1]);
  const reduced = useReducedMotion();
  // Labels sit on the side of the bar that has room
  const labelLeft = from + span / 2 > COLS * 0.62;

  return (
    <div className="relative h-10 sm:h-11">
      <motion.div
        className={`absolute inset-y-0 my-auto origin-left rounded-md transition-opacity duration-200 ${
          thin ? 'h-3' : 'h-7'
        } ${dim ? 'opacity-30' : ''}`}
        style={{
          left: `${(from / COLS) * 100}%`,
          width: `${(span / COLS) * 100}%`,
          background: fill,
          scaleX: reduced ? 1 : scaleX,
        }}
      />
      <motion.span
        className="absolute inset-y-0 flex items-center whitespace-nowrap text-sm font-semibold sm:text-base"
        style={{
          opacity: reduced ? 1 : labelOpacity,
          ...(labelLeft
            ? { right: `calc(${((COLS - from) / COLS) * 100}% + 10px)` }
            : { left: `calc(${((from + span) / COLS) * 100}% + 10px)` }),
        }}
      >
        <span className={`transition-opacity duration-200 ${dim ? 'opacity-40' : ''}`}>{label}</span>
      </motion.span>
    </div>
  );
}

export default function Experience() {
  const [focus, setFocus] = useState(null);
  const chartRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: chartRef, offset: ['start 0.9', 'end 0.6'] });
  const ticks = [
    [0, 'Jan 2025'],
    [6, 'Jul'],
    [12, 'Jan 2026'],
    [18, 'Jul'],
  ];

  return (
    <section id="experience" className="wrap pt-28 sm:pt-40">
      <h2 className="section-title">Experience</h2>
      <p className="mt-4 max-w-[52ch] text-lg text-muted">
        Three internships, with projects running alongside them.
      </p>

      <div ref={chartRef} className="relative mt-12" aria-hidden="true">
        <div className="absolute inset-0">
          {ticks.map(([m]) => (
            <span key={m} className="absolute inset-y-0 w-px bg-line" style={{ left: `${(m / COLS) * 100}%` }} />
          ))}
        </div>
        <div className="relative h-8 text-sm text-muted">
          {ticks.map(([m, t]) => (
            <span key={m} className="absolute pl-2" style={{ left: `${(m / COLS) * 100}%` }}>
              {t}
            </span>
          ))}
        </div>
        {[...experienceData].reverse().map((x, i) => (
          <Bar
            key={x.id}
            item={x}
            label={x.shortName || x.company}
            fill="var(--ink)"
            dim={focus && focus !== x.id}
            progress={scrollYProgress}
            order={i}
          />
        ))}
        {[...projectsData].reverse().map((x, i) => (
          <Bar
            key={x.id}
            item={x}
            label={x.name}
            fill={PROJECT_FILL[x.id]}
            thin
            dim={Boolean(focus)}
            progress={scrollYProgress}
            order={i + 3}
          />
        ))}
      </div>

      <ol className="mt-16">
        {experienceData.map((x) => (
          <li
            key={x.id}
            onPointerEnter={() => setFocus(x.id)}
            onPointerLeave={() => setFocus(null)}
            className="grid gap-x-10 gap-y-3 border-t-2 border-line py-9 lg:grid-cols-[1fr_1.7fr]"
          >
            <div>
              <h3 className="display text-2xl !leading-tight sm:text-[1.7rem]">{x.company}</h3>
              <p className="mt-2 text-lg font-semibold">{x.role}</p>
              <p className="text-muted">
                {rangeLabel(x.start, x.end)}, {durationLabel(x.start, x.end)}
              </p>
            </div>
            <div className="max-w-[68ch]">
              <ul className="list-disc space-y-2.5 pl-5 marker:text-muted">
                {x.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className="mt-4 text-muted">
                <span className="font-semibold text-ink">Skills used:</span> {x.skills.join(', ')}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
