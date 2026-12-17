'use client';

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';

/**
 * The line-art portrait, with eyes that follow the pointer and a slight turn of
 * the head towards it.
 *
 * The drawing is one flat image, so the eyes are not separate artwork. Each eye
 * is a second copy of the same image, shifted a few pixels and shown only
 * through a soft oval mask inside that eye. Moving the copy moves the iris; the
 * lids around it stay put because the mask fades out before it reaches them.
 *
 * Coordinates are in the image's own pixels (448 x 576). Still on touch screens
 * and for anyone who asked for reduced motion.
 */
const SRC = '/images/profile/imran-face.png';
const W = 448;
const H = 576;
const EYES = [
  { id: 'l', cx: 168, cy: 289 },
  { id: 'r', cx: 298, cy: 295 },
];
const RX = 27;
const RY = 7.5;
// How far the iris can travel inside the eye, in image pixels.
const REACH_X = 4.5;
const REACH_Y = 1.6;

export default function LivePortrait({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const nx = useMotionValue(0);
  const ny = useMotionValue(0);
  const spring = { stiffness: 140, damping: 18, mass: 0.6 };
  const sx = useSpring(nx, spring);
  const sy = useSpring(ny, spring);
  const eyeX = useTransform(sx, (v) => v * REACH_X);
  const eyeY = useTransform(sy, (v) => v * REACH_Y);
  const turnY = useTransform(sx, (v) => v * 9);
  const turnX = useTransform(sy, (v) => v * -6);

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      const el = box.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      // Distance from the face, eased so the eyes settle well before the screen edge.
      const dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
      const dy = (e.clientY - (r.top + r.height * 0.5)) / (window.innerHeight / 2);
      nx.set(Math.max(-1, Math.min(1, dx * 1.6)));
      ny.set(Math.max(-1, Math.min(1, dy * 1.6)));
    };
    const rest = () => {
      nx.set(0);
      ny.set(0);
    };
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerleave', rest);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', rest);
    };
  }, [reduce, nx, ny]);

  return (
    <div ref={box} className={className} style={{ perspective: 700 }}>
      <motion.svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Line drawing of Imran Mohammed"
        className="h-full w-full"
        style={reduce ? {} : { rotateY: turnY, rotateX: turnX }}
      >
        <defs>
          <radialGradient id="eye-fade">
            <stop offset="0.55" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </radialGradient>
          {EYES.map((e) => (
            <mask key={e.id} id={`eye-${e.id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
              <ellipse cx={e.cx} cy={e.cy} rx={RX} ry={RY} fill="url(#eye-fade)" />
            </mask>
          ))}
        </defs>
        <image href={SRC} width={W} height={H} />
        {!reduce &&
          EYES.map((e) => (
            <g key={e.id} mask={`url(#eye-${e.id})`}>
              <motion.image href={SRC} width={W} height={H} style={{ x: eyeX, y: eyeY }} />
            </g>
          ))}
      </motion.svg>
    </div>
  );
}
