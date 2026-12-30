import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { layers, traces } from '../data/portfolioData';

const COLOURS = {
  interface: ['#FFB72B', '#B87A06'],
  server: ['#FF6F9F', '#B8336A'],
  ai: ['#B9A8FF', '#6C58C9'],
  data: ['#62E3BF', '#1F9476'],
};
const LEVEL = { interface: 3, server: 2, ai: 1, data: 0 };
const GAP = 96;
const STEP_MS = 2300;

/* What the top plate shows for each project */
function ScreenArt({ id, done }) {
  const ink = '#06282B';
  if (id === 'civiccare') {
    return (
      <g>
        <path d="M0 118C60 96 96 150 160 120S270 70 340 96" fill="none" stroke={ink} strokeWidth="5" opacity=".35" />
        <path d="M70 40C84 90 120 110 128 176M236 40C214 88 246 120 232 176" fill="none" stroke={ink} strokeWidth="5" opacity=".35" />
        <motion.g
          initial={{ y: -46, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.25 }}
        >
          <path d="M170 134c-20-26-30-38-30-54a30 30 0 1 1 60 0c0 16-10 28-30 54Z" fill={done ? ink : '#fff'} stroke={ink} strokeWidth="6" strokeLinejoin="round" />
          <circle cx="170" cy="80" r="9" fill={done ? '#fff' : ink} />
        </motion.g>
      </g>
    );
  }
  if (id === 'cinemind-ai') {
    return (
      <g>
        <rect x="0" y="44" width="340" height="38" rx="19" fill="#fff" stroke={ink} strokeWidth="5" />
        <motion.rect x="20" y="58" height="10" rx="5" fill={ink} initial={{ width: 0 }} animate={{ width: 210 }} transition={{ duration: 1.1, ease: 'linear' }} />
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.rect
            key={i}
            x={i * 70}
            y="100"
            width="60"
            height="78"
            rx="8"
            stroke={ink}
            strokeWidth="5"
            initial={false}
            animate={{ fill: done ? '#ffffff' : 'rgba(6,40,43,0)', opacity: done ? 1 : 0.4 }}
            transition={{ delay: done ? i * 0.09 : 0 }}
          />
        ))}
      </g>
    );
  }
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${44 + i * 48})`}>
          <motion.circle
            cx="18"
            cy="18"
            r="15"
            stroke={ink}
            strokeWidth="5"
            initial={false}
            animate={{ fill: done ? '#ffffff' : 'rgba(6,40,43,0)' }}
            transition={{ delay: done ? i * 0.12 : 0 }}
          />
          <motion.rect
            x="50"
            y="6"
            height="10"
            rx="5"
            fill={ink}
            initial={false}
            animate={{ width: done ? [210, 170, 240][i] : 90, opacity: done ? 1 : 0.35 }}
            transition={{ duration: 0.5, delay: done ? i * 0.12 : 0 }}
          />
          <rect x="50" y="24" height="7" width="70" rx="3.5" fill={ink} opacity=".35" />
        </g>
      ))}
    </g>
  );
}

function Plate({ layer, gap, trace, active, stepKey, done }) {
  const level = LEVEL[layer.id];
  const z = useTransform(gap, (g) => g * level);
  const [fill, edge] = COLOURS[layer.id];
  const tech = trace.tech[layer.id];

  return (
    <motion.div
      className={`plate ${tech ? '' : 'plate-off'}`}
      style={{ z, '--c': fill, '--e': edge }}
    >
      {active && (
        <span key={stepKey} className="absolute inset-0 overflow-hidden rounded-[inherit]">
          <span className="plate-ring plate-ring-on" />
          <span className="plate-ring plate-ring-on" />
        </span>
      )}
      {layer.id === 'interface' && (
        <svg viewBox="0 0 340 190" className="absolute left-[30px] top-[14px] w-[340px]" aria-hidden="true">
          <circle cx="8" cy="12" r="6" fill="#06282B" />
          <circle cx="28" cy="12" r="6" fill="#06282B" />
          <circle cx="48" cy="12" r="6" fill="#06282B" />
          <ScreenArt key={trace.id} id={trace.id} done={done} />
        </svg>
      )}
      <div className="absolute bottom-[18px] left-[80px] right-6 flex items-baseline justify-between gap-3">
        <span className="font-display text-[31px] font-extrabold leading-none tracking-tight [font-stretch:120%]">
          {layer.name}
        </span>
        <span className="whitespace-nowrap text-[19px] font-semibold leading-none">{tech || 'not used'}</span>
      </div>
    </motion.div>
  );
}

export default function StackTracer({ scroll }) {
  const reduced = useReducedMotion();
  const rootRef = useRef(null);
  const inView = useInView(rootRef, { amount: 0.3 });

  const [traceIndex, setTraceIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const [touched, setTouched] = useState(false);
  const [ready, setReady] = useState(Boolean(reduced));

  const trace = traces[traceIndex];
  const current = trace.steps[step];
  const done = step === trace.steps.length - 1;

  // Load: the plates land together, then part. Scroll: they close again.
  const open = useMotionValue(reduced ? 1 : 0.14);
  const drop = useMotionValue(reduced ? 0 : -260);
  const gap = useTransform([open, scroll], ([o, s]) => GAP * o * (1 - 0.72 * s));

  useEffect(() => {
    if (reduced) return undefined;
    const a = animate(drop, 0, { type: 'spring', stiffness: 120, damping: 16 });
    const b = animate(open, 1, { type: 'spring', stiffness: 70, damping: 13, delay: 0.45 });
    const t = setTimeout(() => setReady(true), 1300);
    return () => {
      a.stop();
      b.stop();
      clearTimeout(t);
    };
  }, [drop, open, reduced]);

  // Pointer tilt
  const tiltX = useSpring(0, { stiffness: 90, damping: 18 });
  const tiltZ = useSpring(0, { stiffness: 90, damping: 18 });
  const rotateX = useTransform(tiltX, (v) => 60 + v);
  const rotateZ = useTransform(tiltZ, (v) => -45 + v);
  const onMove = useCallback(
    (e) => {
      if (reduced || e.pointerType === 'touch') return;
      const r = e.currentTarget.getBoundingClientRect();
      tiltZ.set(((e.clientX - r.left) / r.width - 0.5) * 22);
      tiltX.set(((e.clientY - r.top) / r.height - 0.5) * -12);
    },
    [reduced, tiltX, tiltZ]
  );
  const onLeave = () => {
    tiltX.set(0);
    tiltZ.set(0);
  };

  // The request
  const level = useSpring(3, { stiffness: 85, damping: 17 });
  const packetZ = useTransform([level, gap], ([l, g]) => l * g + 26);
  const threadH = useTransform(gap, (g) => g * 3);
  useEffect(() => {
    const target = LEVEL[current.layer];
    if (reduced) level.jump(target);
    else level.set(target);
  }, [current.layer, level, reduced]);

  useEffect(() => {
    if (!playing || !inView || !ready) return undefined;
    const t = setTimeout(
      () => {
        if (!done) setStep((s) => s + 1);
        else {
          setTraceIndex((i) => (i + 1) % traces.length);
          setStep(0);
        }
      },
      done ? STEP_MS + 900 : STEP_MS
    );
    return () => clearTimeout(t);
  }, [playing, inView, ready, step, traceIndex, done]);

  const choose = (i) => {
    setTouched(true);
    setTraceIndex(i);
    setStep(0);
    setPlaying(true);
  };

  return (
    <div ref={rootRef}>
      <div className="stage" onPointerMove={onMove} onPointerLeave={onLeave} aria-hidden="true">
        <div className="stage-scale">
          <motion.div className="stack3d" style={{ rotateX, rotateZ, y: drop }}>
            {[...layers].reverse().map((layer) => (
              <Plate
                key={layer.id}
                layer={layer}
                gap={gap}
                trace={trace}
                active={ready && current.layer === layer.id}
                stepKey={`${trace.id}-${step}`}
                done={done}
              />
            ))}
            {/* The line the request travels along, standing up through the front corner */}
            <div className="thread">
              <motion.div className="w-[5px] bg-[var(--ink)]" style={{ height: threadH }} />
            </div>
            <motion.div className="packet" style={{ z: packetZ }}>
              <div className="packet-ball" style={{ transform: 'rotateZ(45deg) rotateX(-60deg) translateZ(24px)' }} />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="mt-4 sm:mt-0">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => {
              setTouched(true);
              setPlaying((p) => !p);
            }}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border-2 border-line"
            aria-label={playing ? 'Pause the animation' : 'Play the animation'}
          >
            {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
          </button>
          <p className="mb-4 min-h-[4.2em] text-lg leading-snug sm:min-h-[2.8em]" aria-live={touched ? 'polite' : 'off'}>
            <strong className="font-semibold">{trace.project}</strong>, step {step + 1} of{' '}
            {trace.steps.length}
            <br />
            {current.text}
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a request to follow">
          {traces.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => choose(i)}
              aria-pressed={i === traceIndex}
              className={`min-h-[44px] rounded-xl border-2 px-4 font-semibold transition-colors ${
                i === traceIndex
                  ? 'border-ink bg-ink text-ground'
                  : 'border-line hover:border-ink'
              }`}
            >
              {t.action}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
