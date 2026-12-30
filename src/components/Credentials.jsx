import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { achievementsData, certificationsData, educationData } from '../data/portfolioData';
import CertificateDialog from './CertificateDialog';

export default function Credentials() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="credentials" className="wrap py-28 sm:py-40">
      <h2 className="section-title">Credentials</h2>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        {certificationsData.map((c) => (
          <div key={c.id} className="flex flex-col">
            <button
              type="button"
              onClick={() => setOpen(c)}
              className="group rounded-2xl bg-raised p-5 text-left sm:p-8"
              aria-label={`View the ${c.title} certificate`}
            >
              <motion.img
                layoutId={`cert-${c.id}`}
                src={c.image}
                alt=""
                width="792"
                height="612"
                loading="lazy"
                className="h-auto w-full rounded-lg bg-white"
                whileHover={{ rotate: -1.5, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              />
            </button>
            <h3 className="mt-5 text-xl font-bold leading-snug">{c.title}</h3>
            <p className="text-muted">
              {c.organization}, {c.issued}
            </p>
            <p className="mt-2 max-w-[52ch]">{c.description}</p>
            <button type="button" onClick={() => setOpen(c)} className="link mt-3 self-start">
              View certificate
            </button>
          </div>
        ))}
      </div>

      <div className="mt-24 grid gap-16 lg:grid-cols-2">
        <div>
          <h3 className="display text-2xl sm:text-3xl">Achievements</h3>
          <ul className="mt-6">
            {achievementsData.map((a) => (
              <li key={a.id} className="border-t-2 border-line py-5">
                <h4 className="text-xl font-bold">{a.title}</h4>
                <p className="mt-1 max-w-[52ch] text-muted">{a.text}</p>
                {a.url && (
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block">
                    {a.linkText}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="display text-2xl sm:text-3xl">Education</h3>
          <ul className="mt-6">
            {educationData.map((e) => (
              <li key={e.id} className="flex items-baseline justify-between gap-6 border-t-2 border-line py-5">
                <div>
                  <h4 className="text-xl font-bold leading-snug">{e.title}</h4>
                  <p className="mt-1 text-muted">{e.place}</p>
                  {e.when && <p className="text-muted">{e.when}</p>}
                </div>
                <span className="display text-2xl tabular-nums">{e.score}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <AnimatePresence>
        {open && <CertificateDialog key={open.id} cert={open} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
