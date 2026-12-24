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
    dates: 'Feb 2023 → now',
    desc: 'AI products for teachers and school leaders. Design lead on Cognition.',
    logo: '/images/logos/timeline/newglobe.png',
    left: 75.52,
    width: 24.38,
  },
];
const YEARS = Array.from({ length: 16 }, (_, i) => 2011 + i);
const NOW = ROLES.length - 1;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export default function Experience() {
  const [active, setActive] = useState(NOW);
  const drawRef = useRef<HTMLDivElement>(null);

  // The scale draws in from left to right as the section scrolls up the screen.
  useEffect(() => {
    const el = drawRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const h = window.innerHeight;
      const p = easeOut(clamp((h * 0.95 - r.top) / (h * 0.6)));
      el.style.clipPath = p >= 1 ? '' : `inset(-260px ${(1 - p) * 100}% -40px -20px)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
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
          <h2 id="h-experience" className="!mb-0 text-[32px] font-semibold leading-[1.2] tracking-[-0.02em] text-text-primary">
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
