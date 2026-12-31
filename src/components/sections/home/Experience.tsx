'use client';

import { useEffect, useRef, useState } from 'react';

import HandNote from '@/components/ui/HandNote';

// 2011 to 2026 across the width: one sixteenth per year.
const ROLES = [
  {
    company: 'Google',
    role: 'Usability Analyst Lead',
    dates: 'Jun 2011 → Dec 2014',
    desc: 'Embedded with the Google News team, finding and fixing usability problems with product and engineering.',
    logo: '/images/logos/timeline/google.png',
    left: 2.6,
    width: 22.4,
  },
  {
    company: 'Flymedi',
    role: 'UX Designer, consultant',
    dates: 'Jan 2015 → May 2017',
    desc: 'Startups in India, the US and Europe, working side by side with their developers and product managers.',
    logo: '/images/logos/timeline/flymedi.png',
    left: 25,
    width: 15.1,
  },
  {
    company: 'Optum',
    role: 'UX Designer',
    dates: 'Jun 2017 → Jan 2023',
    desc: 'Designed Optum Bank, a healthcare payments product used by patients and employers.',
    logo: '/images/logos/timeline/optum.png',
    left: 40.1,
    width: 35.42,
  },
  {
    company: 'NewGlobe',
    role: 'Senior Product Designer',
    dates: 'Feb 2023 → Jun 2026',
    desc: 'AI products for teachers and school leaders. Design lead on Cognition.',
    logo: '/images/logos/timeline/newglobe.png',
    left: 75.52,
    width: 20.83,
  },
];
const YEARS = Array.from({ length: 16 }, (_, i) => 2011 + i);
const NOW = ROLES.length - 1;

// Set once the timeline has drawn, so it plays once per visit, even after coming back from another page.
let hasDrawn = false;

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export default function Experience() {
  const [active, setActive] = useState(NOW);
  const drawRef = useRef<HTMLDivElement>(null);

  // Once the whole timeline is on screen, the scale draws in from left to right, 2011 to now.
  // Time-based, so it never races ahead of the reader while they scroll. Plays once, then stays drawn.
  useEffect(() => {
    const el = drawRef.current;
    if (!el || hasDrawn) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const DURATION = 2400;
    const clip = (p: number) => {
      el.style.clipPath = p >= 1 ? '' : `inset(-260px ${(1 - p) * 100}% -40px -20px)`;
    };
    let state: 'waiting' | 'playing' = 'waiting';
    let raf = 0;
    let t0 = 0;
    const tick = () => {
      const t = Math.min(1, (performance.now() - t0) / DURATION);
      clip(easeOut(t));
      if (t < 1) raf = requestAnimationFrame(tick);
      else hasDrawn = true;
    };
    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.height === 0) return; // hidden on phones
      const h = window.innerHeight;
      // The labels sit up to 240px above the scale, so "in view" means all of it, below the header.
      const inView = r.top >= 64 && r.bottom <= h;
      if (state === 'waiting' && inView) {
        state = 'playing';
        t0 = performance.now();
        tick();
      }
    };
    clip(0);
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
      cancelAnimationFrame(raf);
      el.style.clipPath = '';
    };
  }, []);

  return (
    <section aria-labelledby="h-experience" className="mx-auto w-full max-w-[920px] px-6 pt-24">
      {/* Turns each colour logo into a flat navy mark; white backgrounds drop out. */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter id="lgnavy" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0.086  0 0 0 0 0.125  0 0 0 0 0.212  -4 -4 -4 0 12" result="c" />
          <feComposite in="c" in2="SourceAlpha" operator="in" />
        </filter>
      </svg>

      <div className="border-t border-border pt-20">
        <div className="mb-10 flex flex-wrap items-baseline gap-4">
          <h2 id="h-experience" className="!mb-0 title-600 text-[36px] leading-[1.1] tracking-[-0.0425em] text-text-primary sm:text-[48px]">
            Experience
          </h2>
          <HandNote>from usability to AI products</HandNote>
        </div>

        {/* Wide screens: the drawn timeline. */}
        <div ref={drawRef} className="hidden md:block" onMouseLeave={() => setActive(NOW)}>
          <ul className="relative m-0 h-60 list-none p-0">
            {ROLES.map((r, i) => {
              const on = active === i;
              return (
                <li key={r.company} className="absolute bottom-0" style={{ left: `${r.left}%` }}>
                  <button
                    type="button"
                    aria-label={`${r.company}, ${r.role}, ${r.dates}. ${r.desc}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onBlur={() => setActive(NOW)}
                    className="flex min-h-[44px] flex-col justify-end border-0 bg-transparent p-0 pb-2 pr-2 text-left focus:outline-none focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={r.logo}
                      alt=""
                      className="h-6 w-6 origin-bottom-left object-contain transition-transform duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                      style={{ filter: 'url(#lgnavy)', transform: on ? 'scale(1.5)' : 'none' }}
                    />
                  </button>
                </li>
              );
            })}
            {/* One details card for the active role. Near the right edge it pins to the edge so it never spills. */}
            {(() => {
              const r = ROLES[active]!;
              const flip = r.left > 60;
              return (
                <li
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-[68px] whitespace-nowrap text-[15px] leading-[1.65] text-text-tertiary ${flip ? 'right-0 text-right' : ''}`}
                  style={flip ? undefined : { left: `${r.left}%` }}
                >
                  <b className="mb-1.5 block text-base font-semibold text-text-primary">{r.company}</b>
                  {r.role}
                  <br />
                  {r.dates}
                  <span className={`mt-4 block w-[280px] whitespace-normal text-text-secondary ${flip ? 'ml-auto' : ''}`}>{r.desc}</span>
                </li>
              );
            })()}
          </ul>

          <div
            aria-hidden="true"
            className="relative h-[22px]"
            style={{
              backgroundImage:
                'linear-gradient(90deg, var(--border-secondary) 1px, transparent 1px), linear-gradient(90deg, var(--border-primary) 1px, transparent 1px)',
              backgroundSize: 'calc(100% / 16) 22px, calc(100% / 64) 10px',
              backgroundRepeat: 'repeat-x',
            }}
          >
            {ROLES.map((r, i) => (
              <i
                key={r.company}
                className="absolute top-0 h-full border-l transition-opacity duration-200"
                style={{
                  left: `${r.left}%`,
                  width: `${r.width}%`,
                  background: 'rgba(22,32,54,0.08)',
                  borderColor: '#162036',
                  opacity: active === i ? 1 : 0,
                }}
              />
            ))}
          </div>
          <div aria-hidden="true" className="relative mt-2 h-5 text-xs font-medium leading-none text-text-tertiary">
            {YEARS.map((y, i) => (
              <span key={y} className="absolute top-0" style={{ left: `${(i * 100) / 16}%` }}>
                {y}
              </span>
            ))}
          </div>
        </div>

        {/* Phones: the same roles as a plain list, newest first. */}
        <ol className="m-0 flex list-none flex-col gap-8 p-0 md:hidden">
          {[...ROLES].reverse().map(r => (
            <li key={r.company} className="flex gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={r.logo} alt="" className="mt-1 h-7 w-7 shrink-0 object-contain" style={{ filter: 'url(#lgnavy)' }} />
              <div className="text-[15px] leading-[1.65] text-text-tertiary">
                <b className="mb-1 block text-base font-semibold text-text-primary">{r.company}</b>
                {r.role} · {r.dates}
                <p className="!mb-0 mt-2 text-text-secondary">{r.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
