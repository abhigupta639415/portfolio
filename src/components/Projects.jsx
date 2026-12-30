import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { projectsData } from '../data/portfolioData';
import { rangeLabel } from '../lib/dates';
import FilmSearch from './FilmSearch';

const SHEETS = ['bg-pink', 'bg-marigold', 'bg-lilac'];

function Sheet({ project, index }) {
  const markerRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: markerRef,
    offset: ['start end', 'start 0.18'],
  });
  // The picture arrives lying down like a stack plate, then stands up to face you.
  const rotateX = useTransform(scrollYProgress, [0.25, 1], [52, 0]);
  const rotateZ = useTransform(scrollYProgress, [0.25, 1], [-34, 0]);
  const scale = useTransform(scrollYProgress, [0.25, 1], [0.72, 1]);

  return (
    <>
      <div ref={markerRef} aria-hidden="true" />
      <article
        className={`sheet on-colour ${SHEETS[index]} mb-6 overflow-hidden sheets:sticky sheets:mb-0 sheets:min-h-[calc(100svh-132px)]`}
        style={{ top: 84 + index * 18 }}
      >
        <div className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:p-14 sheets:min-h-[calc(100svh-132px)]">
          <div>
            <h3 className="display text-[clamp(2.1rem,4.6vw,3.9rem)]">{project.name}</h3>
            <p className="mt-2 font-medium">{rangeLabel(project.start, project.end)}</p>
            <p className="mt-5 max-w-[46ch] text-xl font-medium leading-snug">{project.summary}</p>
            <ul className="mt-5 max-w-[56ch] list-disc space-y-2 pl-5">
              {project.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="mt-5 max-w-[56ch]">Built with {project.stack}.</p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="btn-petrol">
                Open {project.name}
              </a>
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-line">
                Read the code
              </a>
            </div>
          </div>
          <div style={{ perspective: 1600 }} className="max-lg:order-first">
            <motion.div style={reduced ? undefined : { rotateX, rotateZ, scale }}>
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width="1378"
                  height="829"
                  loading="lazy"
                  className="shot h-auto w-full"
                />
              ) : (
                <FilmSearch />
              )}
            </motion.div>
          </div>
        </div>
      </article>
    </>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="px-3 sm:px-5">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="section-title mb-8 px-2 sm:px-3">Projects</h2>
        {projectsData.map((p, i) => (
          <Sheet key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
