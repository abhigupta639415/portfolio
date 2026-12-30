import React, { useRef } from 'react';
import { useScroll } from 'framer-motion';
import { heroData, personalInfo } from '../data/portfolioData';
import StackTracer from './StackTracer';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const [first, last] = personalInfo.name.split(' ');

  return (
    <section id="top" ref={ref} className="overflow-x-clip pt-[72px]">
      <div className="wrap grid items-center gap-x-6 gap-y-8 py-10 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1.02fr_1fr] lg:py-6">
        <div>
          <h1 className="hero-name">
            {first}
            <br />
            {last}
          </h1>
          <p className="mt-7 max-w-[34ch] text-[1.35rem] font-medium leading-snug sm:text-2xl">
            {heroData.intro}
          </p>
          <p className="mt-4 max-w-[46ch] text-muted">{heroData.status}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn-solid">
              See my projects
            </a>
            <a
              href={personalInfo.resumePdfUrl}
              download="Abhishek_Gupta_Resume.pdf"
              className="btn-line"
            >
              Download resume
            </a>
          </div>
        </div>
        <StackTracer scroll={scrollYProgress} />
      </div>
    </section>
  );
}
