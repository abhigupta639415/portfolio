import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const LINKS = [
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['credentials', 'Credentials'],
  ['contact', 'Contact'],
];

function useActiveSection() {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ['top', ...LINKS.map(([id]) => id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

function Mark() {
  // The hero stack, in miniature. The plates part when you hover the name.
  const plates = ['#62E3BF', '#B9A8FF', '#FF6F9F', '#FFB72B'];
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9 overflow-visible" aria-hidden="true">
      {plates.map((fill, i) => (
        <path
          key={fill}
          d="M20 12 34 19 20 26 6 19Z"
          fill={fill}
          stroke="#06282B"
          strokeWidth="1.5"
          strokeLinejoin="round"
          className="transition-transform duration-300 ease-out group-hover:[transform:translateY(var(--open))]"
          style={{ '--open': `${10.5 - i * 7}px`, transform: `translateY(${7.5 - i * 5}px)` }}
        />
      ))}
    </svg>
  );
}

export default function Nav() {
  const { isDark, toggleTheme } = useTheme();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-ground">
      <nav className="wrap flex h-[72px] items-center justify-between gap-4" aria-label="Main">
        <a href="#top" className="group flex items-center gap-3 font-semibold">
          <Mark />
          <span className="max-[380px]:sr-only">{personalInfo.name}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map(([id, label]) => (
            <li key={id} className="relative">
              <a href={`#${id}`} className="block px-3.5 py-2 font-medium">
                {label}
              </a>
              {active === id && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-x-3.5 bottom-1 h-[3px] rounded-full bg-marigold"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-12 w-12 place-items-center rounded-xl"
            aria-label={isDark ? 'Switch to light colours' : 'Switch to dark colours'}
          >
            {isDark ? <Sun size={21} /> : <Moon size={21} />}
          </button>
          <a
            href={personalInfo.resumePdfUrl}
            download="Abhishek_Gupta_Resume.pdf"
            className="btn-solid !min-h-[42px] max-lg:hidden"
          >
            Download resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-12 w-12 place-items-center rounded-xl lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden border-b-2 border-line lg:hidden"
          >
            <ul className="wrap pb-6 pt-2">
              {LINKS.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="display block py-3 text-2xl"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <a
                  href={personalInfo.resumePdfUrl}
                  download="Abhishek_Gupta_Resume.pdf"
                  className="btn-solid w-full"
                >
                  Download resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
