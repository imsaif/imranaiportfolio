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

const SPECIALISTS = ['design-empathy', 'information-architect', 'accessibility-specialist', 'design-critic', 'anti-slop-designer'];

/**
 * "Work": three projects in a mixed grid. On wide screens the cards land one by one on a small
 * tilted pile as the section scrolls in, then the pile grows into the grid. Phones and reduced
 * motion get the grid as it is.
 */
export default function Work() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const wide = window.matchMedia('(min-width: 768px)');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = Array.from(grid.children) as HTMLElement[];
    const reset = () =>
      cards.forEach(c => {
        c.style.transform = '';
        c.style.opacity = '';
        c.style.zIndex = '';
        c.style.transition = '';
      });

    let raf = 0;
    const frame = () => {
      raf = 0;
      if (!wide.matches) return reset();
      const h = window.innerHeight;
      const g = grid.getBoundingClientRect();
      const raw = clamp((h * 0.5 - g.top) / (h * 0.38));
      const expand = ease(clamp((raw - 0.5) / 0.5));
      const q = 1 - expand;
      if (q < 0.001) return reset();
      const gx = g.left + g.width / 2;
      const gy = Math.max(g.top + 120, Math.min(g.top + g.height / 2, h * 0.6));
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
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    frame();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
      reset();
    };
  }, []);

  return (
    <section aria-labelledby="h-work" className="mx-auto w-full max-w-[920px] px-6 pt-24">
      <div className="flex flex-col gap-6 border-t border-border pt-20">
        <div className="flex flex-wrap items-baseline gap-4">
          <h2 id="h-work" className="!mb-0 text-[32px] font-semibold leading-[1.2] tracking-[-0.02em] text-text-primary">
            Work
          </h2>
          <HandNote>the ones I&apos;m proudest of</HandNote>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 gap-6 md:grid-cols-3 md:grid-rows-[280px_240px]">
          {/* Cognition: the only card with a case study for now, so the whole card links. */}
          <Link
            href="/casestudy/cognition"
            className={`${card} block bg-background-grain no-underline transition-shadow hover:shadow-md focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)] md:col-span-2 md:row-start-1 md:pr-[280px]`}
          >
            <p className={eyebrow}>Cognition · NewGlobe</p>
            <p className="!mb-0 mt-3 text-[44px] font-bold leading-none tracking-[-0.03em] text-text-primary">41,000</p>
            <p className="!mb-0 mt-2 text-base leading-[1.5]">pupils across Bayelsa State, Nigeria</p>
            <p className="!mb-0 mt-2 text-[13px] font-medium leading-[1.5] text-text-tertiary">
              Unveiled at the Education World Forum, London, May 2026
            </p>
            <span className={cta}>Read the case study</span>
            {/* The phone peeks up from the card's lower edge: the case study's drawn bezel, scaled down. */}
            <span
              aria-hidden="true"
              className="absolute right-14 top-10 hidden w-[184px] rounded-[26px] bg-gray-900 p-[6px] shadow-[0_2px_6px_rgba(16,24,40,0.10),0_18px_40px_-8px_rgba(16,24,40,0.22)] md:block"
            >
              {/* The live voice mockup from the case study, drawn at 360 x 800 and scaled to fit (172 / 360). */}
              <span className="relative block overflow-hidden rounded-[20px] bg-white" style={{ aspectRatio: '360 / 800' }}>
                <iframe
                  src="/mockups/cognition/voice/index.html"
                  title="Cognition, asking by voice"
                  tabIndex={-1}
                  loading="lazy"
                  className="pointer-events-none absolute left-0 top-0 border-0"
                  style={{ width: 360, height: 800, transform: 'scale(0.4778)', transformOrigin: '0 0' }}
                />
              </span>
            </span>
          </Link>

          {/* designwithclaude: no case study yet, so no link. */}
          <div className={`${card} flex flex-col md:col-start-3 md:row-span-2 md:row-start-1 md:!px-6`}>
            <p className={eyebrow}>designwithclaude · Claude plugin</p>
            <p className="!mb-0 mt-4 text-[44px] font-bold leading-none tracking-[-0.03em] text-text-primary">200+</p>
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
          </div>

          {/* Optum Bank: no case study yet, so no link. */}
          <div className={`${card} flex flex-col md:col-span-2 md:row-start-2`}>
            <p className={eyebrow}>Optum Bank · healthcare payments</p>
            <p className="!mb-0 mt-3 text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-text-primary">HSA reimbursement redesign</p>
            <p className="!mb-0 mt-2 text-base leading-[1.5]">A healthcare payments product used by patients and employers</p>
          </div>
        </div>
      </div>
    </section>
  );
}
