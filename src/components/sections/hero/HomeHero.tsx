'use client';

import { Caveat } from 'next/font/google';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

// Handwritten notes. Loaded here so only the homepage pays for it.
const caveat = Caveat({ subsets: ['latin'], weight: ['500', '700'], display: 'swap' });

const NAVY = '#162036';

// The marker blob behind "make sense", drawn as an inline SVG background.
const SENSE_BG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 130' preserveAspectRatio='none'%3E%3Cpath fill='%23162036' d='M22 44C70 10 300 6 520 12c40 2 68 14 74 34 6 22-2 50-18 64-60 14-300 18-470 10C40 116 18 104 10 86 2 70 8 54 22 44z'/%3E%3C/svg%3E\") center/100% 100% no-repeat";

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const out = (t: number) => 1 - Math.pow(1 - t, 3);
const seg = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));

const SideNote = () => (
  <>
    <svg aria-hidden="true" width="30" height="14" viewBox="0 0 30 14" fill="none" stroke="#CBD2DD" strokeWidth="1.8" strokeLinecap="round" className="absolute -left-0.5 top-1">
      <path d="M2 4c4 0 5 7 10 7s6-8 10-8 4 5 6 5" />
    </svg>
    <span className="block pl-9">
      I recently built an AI plugin at{' '}
      <Image src="/images/logos/anthropic.svg" alt="" width={24} height={24} className="mx-[3px] inline h-6 w-6 align-[-5px]" />
      <b className="font-bold text-text-primary">Anthropic</b>&rsquo;s directory, now used by 1,000+ orgs worldwide.
    </span>
  </>
);

const HomeHero = () => {
  const dragRef = useRef<HTMLSpanElement>(null);
  const liftRef = useRef<HTMLSpanElement>(null);
  const ghostRef = useRef<HTMLSpanElement>(null);
  const curRef = useRef<HTMLSpanElement>(null);
  const eyesRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) return;

    let busy = false;
    let inside = false;
    let start = 0;
    let raf = 0;

    // Hovering "engineering" picks the word up with a named cursor, like a
    // design tool, then sets it back down.
    const frame = (now: number) => {
      const lift = liftRef.current, ghost = ghostRef.current, cur = curRef.current;
      if (!lift || !ghost || !cur) return;
      const t = (now - start) / 3600;
      const up = out(seg(t, 0, 0.1)) * (1 - ease(seg(t, 0.5, 0.86)));
      lift.style.transform = `translate(${(-14 * up).toFixed(1)}px, ${(-0.42 * up).toFixed(3)}em) rotate(${(-2 * up).toFixed(2)}deg)`;
      ghost.style.color = `rgba(22,32,54,${(0.1 * Math.min(1, seg(t, 0, 0.08) * (1 - seg(t, 0.84, 0.95)) * 1.5)).toFixed(3)})`;
      const inn = out(seg(t, 0.06, 0.44)), away = ease(seg(t, 0.88, 1));
      cur.style.opacity = (Math.min(1, seg(t, 0.06, 0.14)) * (1 - away)).toFixed(2);
      cur.style.transform = `translate(${(380 * (1 - inn) + 220 * away).toFixed(1)}px, ${(240 * (1 - inn) + 160 * away).toFixed(1)}px)`;
      if (t < 1) raf = requestAnimationFrame(frame);
      else {
        busy = false;
        lift.style.transform = '';
        ghost.style.color = '';
        cur.style.opacity = '0';
      }
    };

    const onMove = (e: MouseEvent) => {
      const ghost = ghostRef.current;
      if (ghost) {
        const g = ghost.getBoundingClientRect();
        const now = e.clientX >= g.left && e.clientX <= g.right && e.clientY >= g.top && e.clientY <= g.bottom;
        if (now && !inside && !busy) {
          busy = true;
          start = performance.now();
          raf = requestAnimationFrame(frame);
        }
        inside = now;
      }
      // The eyes follow the pointer.
      eyesRef.current?.querySelectorAll<HTMLElement>('[data-pupil]').forEach(p => {
        const r = (p.parentNode as HTMLElement).getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        const a = Math.atan2(dy, dx), k = Math.min(1, Math.hypot(dx, dy) / 160);
        p.style.transform = `translate(${(Math.cos(a) * 5 * k).toFixed(1)}px, ${(Math.sin(a) * 9 * k).toFixed(1)}px)`;
      });
    };

    // Play it once on every load, so visitors who never hover still see it.
    const intro = window.setTimeout(() => {
      if (busy) return;
      busy = true;
      start = performance.now();
      raf = requestAnimationFrame(frame);
    }, 1200);

    document.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.clearTimeout(intro);
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const scrollToStory = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('story');
    if (!target) return; // falls back to the link's own address
    event.preventDefault();
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    // The click says they want to watch, so the video starts while the page scrolls to it.
    target.dispatchEvent(new Event('story:play'));
  };

  return (
    // Clipped sideways: the "Imran" cursor flies in from the right, which would otherwise widen the page on phones.
    <section className="w-full overflow-x-clip bg-background-grain px-6 pb-24" aria-labelledby="hero-title">
      <div className="relative mx-auto max-w-[1160px] pt-28 md:pt-[150px] lg:pl-[150px]">
        <div
          className={`${caveat.className} absolute -top-0 left-0 hidden items-center gap-1.5 text-[26px] leading-tight text-text-tertiary lg:flex lg:top-[104px] lg:-left-2.5`}
          aria-hidden="true"
        >
          <span>Hi, I&rsquo;m Imran</span>
          <svg width="30" height="50" viewBox="0 0 30 50" fill="none" stroke="#A9B3C8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="mt-[30px]">
            <path d="M2 10C7 8 13 7 17 10c3 3-1 7-4 10s0 6 4 8c4 3 1 8 3 12 1 3 3 5 5 7" />
          </svg>
        </div>

        <h1
          id="hero-title"
          className="m-0 text-[40px] font-bold leading-[1.14] tracking-[-0.045em] sm:text-[52px] xl:text-[72px]"
          style={{ color: 'var(--text-hero)' }}
        >
          <span className="sr-only">Hi, I&rsquo;m Imran. </span>
          I blend my design roots with <br className="hidden md:inline" />
          <span ref={dragRef} className="relative inline-block cursor-default">
            <span ref={ghostRef} style={{ color: 'rgba(22,32,54,0)' }}>engineering</span>
            <span ref={liftRef} aria-hidden="true" className="absolute left-0 top-0 whitespace-nowrap" style={{ transformOrigin: '20% 50%' }}>
              engineering
              <span
                ref={curRef}
                className="pointer-events-none absolute -right-3.5 bottom-[0.02em] flex flex-col items-start"
                style={{ opacity: 0, transform: 'translate(6px, 6px)' }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24">
                  <path d="M3 2l18 8-8 2.6L10 21z" fill="#3B82F6" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                <span className="-mt-0.5 ml-3.5 rounded-full bg-[#3B82F6] px-[13px] py-2 text-[15px] font-semibold leading-none tracking-normal text-white">
                  Imran
                </span>
              </span>
            </span>
          </span>{' '}
          to make interfaces <br className="hidden md:inline" />
          that just&hellip;{' '}
          <span className="inline-block text-white" style={{ padding: '2px 34px 10px', background: SENSE_BG }}>
            make sense
          </span>
          <span ref={eyesRef} aria-hidden="true" className="relative ml-2.5 inline-flex gap-[3px] align-[0.05em]">
            {[0, 1].map(i => (
              <span
                key={i}
                className="relative inline-block h-10 w-[30px] rounded-full bg-white"
                style={{ border: `3px solid ${NAVY}` }}
              >
                <i
                  data-pupil
                  className="absolute left-1/2 top-1/2 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full transition-transform duration-[120ms] ease-out"
                  style={{ background: NAVY }}
                />
              </span>
            ))}
            <span
              className={`${caveat.className} absolute left-[calc(100%+16px)] top-1.5 hidden w-[300px] origin-top-left rotate-[2.5deg] whitespace-normal text-[26px] font-medium leading-[1.2] tracking-normal text-text-tertiary xl:block`}
            >
              <SideNote />
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#DDE1E9" strokeWidth="2" strokeLinecap="round" className="absolute -right-1.5 -bottom-[30px]">
                <path d="M18 2A16 16 0 0 1 2 18" />
                <path d="M27 2A25 25 0 0 1 2 27" />
                <path d="M36 2A34 34 0 0 1 2 36" />
              </svg>
            </span>
          </span>
        </h1>

        {/* Under the headline on smaller screens; screen-reader text on wide ones, where the drawn copy sits beside the eyes. */}
        <p className={`${caveat.className} relative mt-6 max-w-[300px] text-[26px] leading-[1.2] text-text-tertiary xl:sr-only`}>
          <SideNote />
        </p>

        <div className="mt-14 flex flex-wrap gap-3">
          <a
            href="mailto:imranrizom@gmail.com"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-[22px] text-[15px] font-medium leading-none text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--ring-focus)]"
            style={{ background: NAVY }}
          >
            Let&rsquo;s talk
          </a>
          <a
            href="/casestudy/aiex"
            onClick={scrollToStory}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-secondary)] bg-white px-[22px] text-[15px] font-medium leading-none text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--ring-focus)]"
          >
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
            Watch the 2-minute story
          </a>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
