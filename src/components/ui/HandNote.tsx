'use client';

import { Caveat } from 'next/font/google';
import { useEffect, useRef } from 'react';

const caveat = Caveat({ subsets: ['latin'], weight: ['500'], display: 'swap' });

const clamp = (v: number) => Math.max(0, Math.min(1, v));

/**
 * A handwritten note beside a heading. When it scrolls fully into view a small
 * pencil writes it in, letter by letter, at an uneven human pace. It resets
 * once it leaves, so it writes again on the way back. On phones and with
 * reduced motion it simply shows written. Screen readers get the whole phrase once.
 */
export default function HandNote({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const note = ref.current;
    if (!note) return;
    const letters = Array.from(note.querySelectorAll<HTMLElement>('[data-l]'));
    const pen = note.querySelector<HTMLElement>('[data-pen]');
    if (!pen) return;

    // Uneven letter speeds, with pauses after spaces and commas.
    let t = 0;
    const plan = letters.map((el, i) => {
      const ch = children[i] ?? '';
      const d = ch === ' ' ? 0 : 70 + ((i * 37) % 50);
      const start = t;
      t += d + (ch === ' ' ? 140 : 12) + (ch === ',' ? 160 : 0);
      return { el, start, d };
    });
    const total = t;

    const draw = (ms: number) => {
      let tipX = 0;
      let writing = false;
      plan.forEach(({ el, start, d }) => {
        const k = d === 0 ? (ms >= start ? 1 : 0) : clamp((ms - start) / d);
        el.style.clipPath = k >= 1 ? '' : `inset(-20% ${(1 - k) * 100}% -20% -5%)`;
        el.style.opacity = k > 0 ? '1' : '0';
        if (k > 0) {
          tipX = el.offsetLeft + el.offsetWidth * k;
          if (k < 1) writing = true;
        }
      });
      const h = note.offsetHeight;
      const lift = ms > total ? clamp((ms - total) / 400) : 0;
      const bob = writing ? Math.sin(ms / 45) * 2 : 0;
      pen.style.opacity = ms <= 0 ? '0' : String(1 - lift);
      pen.style.transform = `translate(${tipX - 4}px, ${h * 0.8 - 22 + bob - lift * 18}px) rotate(${writing ? -4 : 0}deg)`;
    };

    // Phones and reduced motion: shown already written, no pencil.
    if (window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px)').matches) {
      draw(total + 500);
      return;
    }

    let raf = 0;
    let t0 = 0;
    let seen = false;
    let done = false;
    const tick = () => {
      const ms = performance.now() - t0;
      draw(ms);
      if (ms < total + 450) raf = requestAnimationFrame(tick);
      else done = true;
    };
    draw(0);

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e) return;
        if (e.isIntersecting && !seen) {
          seen = true;
          done = false;
          t0 = performance.now();
          tick();
        } else if (!e.isIntersecting && seen && done) {
          seen = false;
          draw(0);
        }
      },
      { threshold: 1 }
    );
    io.observe(note);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [children]);

  return (
    <span
      ref={ref}
      className={`${caveat.className} relative inline-block whitespace-nowrap text-[26px] leading-none`}
      style={{ color: '#7A869E' }}
    >
      <span className="sr-only">{children}</span>
      {Array.from(children).map((ch, i) => (
        <span key={i} data-l aria-hidden="true" className="inline-block whitespace-pre">
          {ch}
        </span>
      ))}
      <span data-pen aria-hidden="true" className="pointer-events-none absolute left-0 top-0 opacity-0" style={{ transformOrigin: '0 100%' }}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5D6B8C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16.5 3.5l4 4L8 20H4v-4z" fill="#ffffff" />
          <path d="M14 6l4 4" />
          <path d="M4 16l4 4" />
        </svg>
      </span>
    </span>
  );
}
