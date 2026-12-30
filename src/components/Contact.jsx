import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;
const EMPTY = { name: '', email: '', message: '' };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))
    e.email = 'Enter an email address like name@company.com.';
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.';
  return e;
}

function Field({ id, label, error, as: Tag = 'input', ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-xl border-2 bg-white/70 px-4 py-3 text-petrol placeholder:text-petrol/60 focus:bg-white ${
          error ? 'border-[#A3123F]' : 'border-petrol'
        }`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 font-semibold text-[#8A0F36]">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  const change = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((v) => ({ ...v, [name]: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    if (!ENDPOINT) {
      const subject = encodeURIComponent(`Message from ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`);
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      setStatus('mail');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(String(res.status));
      setValues(EMPTY);
      setStatus('sent');
    } catch (err) {
      setStatus('error');
    }
  };

  const message = {
    mail: 'Your email app should now be open with this message. Press send there to finish.',
    sent: 'Message sent. I will reply by email.',
    error: `The message did not go through. Email me at ${personalInfo.email} instead.`,
  }[status];

  return (
    <section id="contact" className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="on-colour mx-auto max-w-[1400px] rounded-[32px] bg-mint text-petrol">
        <div className="grid gap-14 p-6 py-14 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:p-16">
          <div>
            <h2 className="display text-[clamp(2.2rem,5.6vw,4.6rem)]">Tell me what you’re building</h2>
            <p className="mt-6 max-w-[42ch] text-xl font-medium leading-snug">
              I’m open to software engineering internships and full-time roles.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <a href={`mailto:${personalInfo.email}`} className="link break-all text-lg sm:text-xl">
                {personalInfo.email}
              </a>
              <button type="button" onClick={copyEmail} className="btn-line !min-h-[44px] !px-4">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'y' : 'n'}
                    className="inline-flex items-center gap-2"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.14 }}
                  >
                    {copied ? <Check size={18} /> : <Copy size={18} />}
                    {copied ? 'Copied' : 'Copy email'}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-lg">
              {[
                ['GitHub', personalInfo.github],
                ['LinkedIn', personalInfo.linkedin],
                ['LeetCode', personalInfo.leetcode],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="link">
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <a href={personalInfo.resumePdfUrl} download="Abhishek_Gupta_Resume.pdf" className="link">
                  Download resume
                </a>
              </li>
            </ul>
            <p className="mt-8">{personalInfo.location}</p>
          </div>

          <form onSubmit={submit} noValidate className="space-y-5">
            <Field id="name" label="Your name" autoComplete="name" value={values.name} onChange={change} error={errors.name} />
            <Field id="email" label="Your email" type="email" autoComplete="email" value={values.email} onChange={change} error={errors.email} />
            <Field as="textarea" id="message" label="Message" rows={5} value={values.message} onChange={change} error={errors.message} />
            <button type="submit" disabled={status === 'sending'} className="btn-petrol disabled:opacity-60">
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p role="status" className="min-h-[1.5em] font-semibold">
              {message}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
