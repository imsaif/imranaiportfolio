'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

import HandNote from '@/components/ui/HandNote';

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const ROTS = [-6, 4, -9];

const card =
  'relative overflow-hidden rounded-2xl border border-border bg-white p-6 text-text-secondary shadow-sm md:p-8';
const eyebrow = '!mb-0 text-[13px] font-medium leading-[1.4] text-text-tertiary';
const cta = 'mt-3 inline-block text-[15px] font-semibold leading-[1.4] text-text-primary underline underline-offset-[3px]';

const VENTURES = [
  {
    href: '/casestudy/servtude',
    eyebrow: 'Servtude · 2011 to 2013',
    title: 'A social network connecting volunteers with NGOs',
    line: '106 members across ten NGO and volunteer groups.',
  },
  {
    href: '/casestudy/blue-angels',
    eyebrow: 'Blue Angels · 2014',
    title: 'Training women as domestic workers for homes nearby',
    line: 'Surveyed about 80 households, then trained women and placed six in homes.',
  },
];

const SPECIALISTS = ['design-empathy', 'information-architect', 'accessibility-specialist', 'design-critic', 'anti-slop-designer'];

/**
 * "Work": three projects in a mixed grid. On wide screens, once the section is fully in view,
 * the cards land one by one on a small tilted pile, then the pile grows into the grid. Phones and reduced
 * motion get the grid as it is.
 */
export default function Work() {
  const gridRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    const head = headRef.current;
    if (!grid || !head) return;
    const wide = window.matchMedia('(min-width: 768px)');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = Array.from(grid.children) as HTMLElement[];
    const DURATION = 2400;
    const reset = () =>
      cards.forEach(c => {
        c.style.transform = '';
        c.style.opacity = '';
        c.style.zIndex = '';
        c.style.transition = '';
      });
    const hide = () =>
      cards.forEach(c => {
        c.style.transition = 'none';
        c.style.opacity = '0';
      });

    // Time-based: nothing moves while scrolling in. Once the heading and the whole grid are on
    // screen, the cards land one by one on a tilted pile, then the pile grows into the grid.
    const draw = (raw: number) => {
      const expand = ease(clamp((raw - 0.5) / 0.5));
      const q = 1 - expand;
      if (q < 0.001) return reset();
      const g = grid.getBoundingClientRect();
      const gx = g.left + g.width / 2;
      const gy = g.top + g.height / 2;
      cards.forEach((c, i) => {
        c.style.transition = 'none';
        c.style.transform = 'none';
        const r = c.getBoundingClientRect();
        const dx = gx - (r.left + r.width / 2);
        const dy = gy - (r.top + r.height / 2);
        const land = ease(clamp((raw - i * 0.14) / 0.16));
        const pile = 0.5 + i * 0.02;
        const sc = pile + (1 - pile) * expand;
        c.style.transform = `translate(${dx * q}px, ${dy * q + (1 - land) * 40}px) rotate(${ROTS[i % 3]! * q}deg) scale(${sc})`;
        c.style.opacity = String(land);
        c.style.zIndex = String(10 + i);
      });
    };

    let state: 'waiting' | 'playing' | 'done' = 'waiting';
    let raf = 0;
    let t0 = 0;
    const tick = () => {
      const raw = clamp((performance.now() - t0) / DURATION);
      draw(raw);
      if (raw < 1) raf = requestAnimationFrame(tick);
      else state = 'done';
    };
    const check = () => {
      if (!wide.matches) {
        cancelAnimationFrame(raf);
        state = 'done';
        return reset();
      }
      const h = window.innerHeight;
      const top = head.getBoundingClientRect().top;
      const g = grid.getBoundingClientRect();
      // In full view: heading below the fixed header and the grid's bottom edge on screen.
      // On a screen too short for both, starting once the grid's top is in the upper quarter.
      const inView = (top >= 64 && g.bottom <= h) || (g.height + 140 > h && g.top <= h * 0.25 && g.bottom > 0);
      const gone = g.top >= h || g.bottom <= 0;
      if (state === 'waiting' && inView) {
        state = 'playing';
        t0 = performance.now();
        tick();
      } else if (state === 'done' && gone) {
        state = 'waiting';
        hide();
      }
    };
    hide();
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
      cancelAnimationFrame(raf);
      reset();
    };
  }, []);

  return (
    <section id="work" aria-labelledby="h-work" className="mx-auto w-full max-w-[920px] px-6 pt-24">
      <div className="flex flex-col gap-6 border-t border-border pt-20">
        <div ref={headRef} className="flex flex-wrap items-baseline gap-4">
          <h2 id="h-work" className="!mb-0 title-600 text-[36px] leading-[1.1] tracking-[-0.0425em] text-text-primary sm:text-[48px]">
            Work
          </h2>
          <HandNote>the ones I&apos;m proudest of</HandNote>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 gap-6 md:grid-cols-3 md:grid-rows-[280px_240px]">
          {/* Cognition and designwithclaude have case studies, so the whole card links. */}
          <Link
            href="/casestudy/cognition"
            className={`${card} block bg-background-grain no-underline transition-shadow hover:shadow-md focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)] md:col-span-2 md:row-start-1 md:pr-[280px]`}
          >
            <p className={eyebrow}>Cognition · NewGlobe</p>
            <p className="!mb-0 mt-3 text-[44px] font-bold leading-none tracking-[-0.03em] text-text-primary">2 states</p>
            <p className="!mb-0 mt-2 text-base leading-[1.5]">run it today: Bayelsa and Jigawa, Nigeria</p>
            <p className="!mb-0 mt-2 text-[13px] font-medium leading-[1.5] text-text-tertiary">
              Unveiled at the Education World Forum, London, May 2026
            </p>
            <span className={cta}>Read the case study</span>
            {/* The phone peeks up from the card's lower edge: the case study's drawn bezel, scaled down. */}
            <span
              aria-hidden="true"
              className="absolute right-14 top-10 hidden w-[184px] rounded-[26px] bg-gray-900 p-[6px] shadow-[0_2px_6px_rgba(16,24,40,0.10),0_18px_40px_-8px_rgba(16,24,40,0.22)] md:block"
            >
              {/* The case study mockup in its phone layout, drawn at 360 x 800 and scaled to fit (172 / 360). */}
              <span className="relative block overflow-hidden rounded-[20px] bg-white" style={{ aspectRatio: '360 / 800' }}>
                <iframe
                  src="/mockups/cognition/prompt-to-answer-phone/index.html"
                  title="Cognition on a phone, answering a question"
                  tabIndex={-1}
                  loading="lazy"
                  className="pointer-events-none absolute left-0 top-0 border-0"
                  style={{ width: 360, height: 800, transform: 'scale(0.4778)', transformOrigin: '0 0' }}
                />
              </span>
            </span>
          </Link>

          <Link
            href="/casestudy/designwithclaude"
            className={`${card} flex flex-col no-underline transition-shadow hover:shadow-md focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)] md:col-start-3 md:row-span-2 md:row-start-1 md:!px-6`}
          >
            <p className={eyebrow}>designwithclaude · Claude plugin</p>
            <p className="!mb-0 mt-4 text-[44px] font-bold leading-none tracking-[-0.03em] text-text-primary">500+</p>
            <p className="!mb-0 mt-4 text-base leading-[1.65]">organisations use it, from its listing in Claude&apos;s plugin directory</p>
            <span
              aria-hidden="true"
              className="mt-6 block rounded-xl border border-border bg-background-grain whitespace-nowrap px-4 pb-3.5 pt-4 font-mono text-[13px] leading-[1.9]"
              style={{ color: '#7A869E' }}
            >
              <span className="block text-text-primary">&gt; /design-with-claude</span>
              <span className="mt-3 block">
                {SPECIALISTS.map(s => (
                  <span key={s} className="block">
                    {s}
                  </span>
                ))}
              </span>
              <span className="mt-3 block" style={{ color: '#A9B3C8' }}>
                + more specialists
              </span>
            </span>
            <span className={`${cta} self-start`}>Read the case study</span>
          </Link>

          {/* Optum Bank: no case study yet, so no link. */}
          <div className={`${card} flex flex-col md:col-span-2 md:row-start-2`}>
            <p className={eyebrow}>Optum Bank · healthcare payments</p>
            <p className="!mb-0 mt-3 text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-text-primary">HSA reimbursement redesign</p>
            <p className="!mb-0 mt-2 text-base leading-[1.5]">A healthcare payments product used by patients and employers</p>
          </div>
        </div>

        {/* Earlier ventures: smaller and quieter than the grid, outside the pile effect. */}
        <div className="mt-10">
          <h3 className="!mb-0 text-[17px] font-semibold leading-[1.4] text-text-primary">Earlier: ventures with NGOs</h3>
          <p className="!mb-0 mt-1 text-[15px] leading-[1.5] text-text-tertiary">
            Long before Cognition, I built two ventures with SAFA, an NGO in Hyderabad.
          </p>
          <ul className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
            {VENTURES.map(v => (
              <li key={v.href}>
                <Link
                  href={v.href}
                  className={`${card} block h-full !shadow-none no-underline transition-colors hover:border-text-tertiary focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)] md:!p-6`}
                >
                  <p className={eyebrow}>{v.eyebrow}</p>
                  <p className="!mb-0 mt-2 text-[20px] font-bold leading-[1.3] tracking-[-0.01em] text-text-primary">{v.title}</p>
                  <p className="!mb-0 mt-2 text-[15px] leading-[1.5]">{v.line}</p>
                  <span className={cta}>Read the case study</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
