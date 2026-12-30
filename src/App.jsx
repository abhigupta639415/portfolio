import React from 'react';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import SmoothScroll from './components/SmoothScroll';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Statement from './components/Statement';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Credentials from './components/Credentials';
import Contact from './components/Contact';

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <SmoothScroll />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-marigold focus:px-4 focus:py-2 focus:font-semibold focus:text-petrol"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">
          <Hero />
          <Statement />
          <Projects />
          <Experience />
          <Skills />
          <Credentials />
          <Contact />
        </main>
      </MotionConfig>
    </ThemeProvider>
  );
}
