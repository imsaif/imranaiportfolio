'use client';

import { motion, type TargetAndTransition, type Transition } from 'framer-motion';
import { useEffect, useState, type ReactNode } from 'react';

/**
 * The plugin tiles' entrance. The cards start as empty outlines; each plugin's
 * icon arrives in character and the card fills in once it lands:
 *   dwic  dances in from the left,
 *   gist  munches its way in from the right,
 *   kalam scribbles into place.
 * They overlap rather than queue, so the whole thing is about 2.5 seconds.
 *
 * Once per visit: coming back shows the cards filled. Any scroll, click or key
 * finishes it at once, and reduced motion skips it entirely.
 */
export type IntroPhase = 'pending' | 'run' | 'done';

const SEEN_KEY = 'plugin-intro-seen';

/** Stretches every timing below. 1 = the first, quicker cut. */
const PACE = 1.6;

export const usePluginIntro = (): IntroPhase => {
  const [phase, setPhase] = useState<IntroPhase>('pending');

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === '1';
    } catch {
      // Storage blocked: play it, nothing else depends on this.
    }
    if (still || seen) {
      setPhase('done');
      return;
    }
    setPhase('run');
    // Marked seen only once it has played or been cut short. Marking it up
    // front let React's development double-run skip straight to the end.
    const finish = () => {
      try {
        sessionStorage.setItem(SEEN_KEY, '1');
      } catch {
        // Storage blocked: it simply plays again next time.
      }
      setPhase('done');
    };
    const timer = window.setTimeout(finish, 3200 * PACE);
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    events.forEach(e => window.addEventListener(e, finish, { once: true, passive: true }));
    return () => {
      window.clearTimeout(timer);
      events.forEach(e => window.removeEventListener(e, finish));
    };
  }, []);

  return phase;
};

type Act = { icon: TargetAndTransition; iconT: Transition; reveal: number };

const ACTS: Record<string, Act> = {
  dwic: {
    // Slides in from the left, then a little dance on the spot.
    icon: {
      opacity: [0, 1, 1, 1, 1, 1, 1],
      x: [-420, 0, 0, 0, 0, 0, 0],
      y: [0, 0, -10, 0, -6, 0, 0],
      rotate: [0, 0, -16, 14, -10, 6, 0],
    },
    iconT: { duration: 1.15 * PACE, delay: 0.15 * PACE, times: [0, 0.38, 0.52, 0.64, 0.76, 0.88, 1], ease: 'easeOut' },
    reveal: 1.05 * PACE,
  },
  gist: {
    // Comes in from the right chomping: the squash is its mouth working.
    icon: {
      opacity: [0, 1, 1, 1, 1, 1, 1],
      x: [420, 280, 160, 70, 0, 0, 0],
      scaleY: [1, 0.72, 1, 0.72, 1, 0.8, 1],
      scaleX: [1, 1.12, 1, 1.12, 1, 1.08, 1],
    },
    iconT: { duration: 1.1 * PACE, delay: 0.75 * PACE, times: [0, 0.18, 0.36, 0.54, 0.72, 0.86, 1], ease: 'linear' },
    reveal: 1.6 * PACE,
  },
  kalam: {
    // Zigzags across the card as if writing, then settles in its slot.
    icon: {
      opacity: [0, 1, 1, 1, 1, 1, 1],
      x: [150, 40, 130, 30, 100, 20, 0],
      y: [70, 54, 44, 34, 26, 14, 0],
      rotate: [0, -12, 10, -12, 10, -6, 0],
    },
    iconT: { duration: 1.0 * PACE, delay: 1.25 * PACE, times: [0, 0.16, 0.32, 0.48, 0.64, 0.82, 1], ease: 'easeInOut' },
    reveal: 2.05 * PACE,
  },
};

const REST = { opacity: 1, x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1 };
const HIDDEN = { opacity: 0, x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1 };
const INSTANT = { duration: 0 };

export const IntroIcon = ({ name, phase, children }: { name: string; phase: IntroPhase; children: ReactNode }) => {
  const act = ACTS[name];
  const animate = phase === 'pending' ? HIDDEN : phase === 'run' && act ? act.icon : REST;
  return (
    <motion.span
      className="relative z-10 inline-flex"
      // Always start hidden: the tile remounts once it learns it can be
      // dragged, and starting from "false" would jump straight to the end.
      initial={HIDDEN}
      animate={animate}
      transition={phase === 'run' && act ? act.iconT : INSTANT}
    >
      {children}
    </motion.span>
  );
};

/** The card's text, held back until its icon has landed. */
export const IntroReveal = ({
  name,
  phase,
  className,
  children,
}: {
  name: string;
  phase: IntroPhase;
  className?: string;
  children: ReactNode;
}) => {
  const act = ACTS[name];
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, y: 6 }}
      animate={phase === 'pending' ? { opacity: 0, y: 6 } : { opacity: 1, y: 0 }}
      transition={phase === 'run' && act ? { duration: 0.35 * PACE, delay: act.reveal, ease: [0.23, 1, 0.32, 1] } : INSTANT}
    >
      {children}
    </motion.span>
  );
};

/** The chalk's trail on the kalam card: drawn while it writes, then wiped. */
export const ChalkTrail = ({ phase }: { phase: IntroPhase }) => {
  if (phase !== 'run') return null;
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 240 170" preserveAspectRatio="none">
      <motion.path
        d="M 186 106 L 76 92 L 166 80 L 66 70 L 136 62 L 56 50"
        fill="none"
        stroke="#9ca3af"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="2 3"
        initial={{ pathLength: 0, opacity: 0.9 }}
        animate={{ pathLength: [0, 1, 1], opacity: [0.9, 0.9, 0] }}
        transition={{ duration: 1.5 * PACE, delay: 1.25 * PACE, times: [0, 0.66, 1] }}
      />
    </svg>
  );
};
