import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, X } from 'lucide-react';

export default function CertificateDialog({ cert, onClose }) {
  const closeRef = useRef(null);
  const boxRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const before = document.activeElement;
    document.documentElement.setAttribute('data-locked', '');
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const items = boxRef.current.querySelectorAll('a[href], button');
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.removeAttribute('data-locked');
      document.body.style.overflow = '';
      before?.focus?.();
    };
  }, [onClose]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(cert.validationNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      setCopied(false);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-petrol/85 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <div
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-label={cert.title}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl rounded-3xl bg-raised p-4 text-ink sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="display text-xl !leading-tight sm:text-2xl">{cert.title}</h3>
            <p className="mt-1 text-muted">
              {cert.organization}, {cert.issued}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border-2 border-line"
            aria-label="Close certificate"
          >
            <X size={22} />
          </button>
        </div>
        <motion.img
          layoutId={`cert-${cert.id}`}
          transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          src={cert.image}
          alt={`${cert.title} certificate`}
          width="792"
          height="612"
          className="mx-auto h-auto max-h-[60svh] w-auto max-w-full rounded-xl bg-white"
        />
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a href={cert.pdf} target="_blank" rel="noopener noreferrer" className="btn-solid">
            Open the PDF
          </a>
          {cert.verificationUrl && (
            <a href={cert.verificationUrl} target="_blank" rel="noopener noreferrer" className="link">
              Verify with AWS
            </a>
          )}
          {cert.validationNumber && (
            <button type="button" onClick={copy} className="link inline-flex items-center gap-2">
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? 'Copied' : 'Copy validation number'}
            </button>
          )}
          {cert.note && <p className="text-muted">{cert.note}</p>}
        </div>
      </div>
    </motion.div>
  );
}
