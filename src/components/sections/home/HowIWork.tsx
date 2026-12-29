'use client';

import { track } from '@vercel/analytics';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import captions from '@/app/casestudy/aiex/story-captions.json';

import { CITED_BY } from './citedLogos';

const CAPTIONS = captions as [number, string][];
const NAVY = '#162036';

/**
 * "How I work": the aiuxdesign.guide story video behind a designed cover.
 * Same video, poster and captions as the aiux case study. Nothing downloads until play.
 */
export default function HowIWork() {
  const box = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const sent = useRef(new Set<string>());
  const [started, setStarted] = useState(false);
  const [line, setLine] = useState('');

  const once = (name: string) => {
    if (sent.current.has(name)) return;
    sent.current.add(name);
    track(name);
  };

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        once('home_video_seen');
        seen.disconnect();
      },
      { threshold: 0.5 }
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  const play = () => {
    setStarted(true);
    video.current?.focus({ preventScroll: true });
    // If the browser refuses, the normal video controls are already showing.
    video.current?.play().catch(() => undefined);
  };

  // The hero's "Watch the 2-minute story" button asks this video to start.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const onPlay = () => play();
    el.addEventListener('story:play', onPlay);
    return () => el.removeEventListener('story:play', onPlay);
  }, []);

  return (
    <section aria-labelledby="h-how" className="mx-auto w-full max-w-[920px] px-6 pt-16">
      <h2 id="h-how" className="!mb-0 text-[36px] font-medium leading-[1.1] tracking-[-0.04em] text-text-primary sm:text-[48px]">
        How I work
      </h2>
      <p className="!mb-8 mt-4 text-lg leading-[1.6] text-text-secondary">
        How I took an AI UX pattern library from research to a product people learn from every day.
      </p>

      <figure
        id="story"
        ref={box}
        className="m-0 scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-white shadow-sm"
      >
        <div className="relative aspect-video">
          <video
            ref={video}
            src="/videos/casestudy/aiex.mp4"
            poster="/images/casestudy/aiex/story-poster.jpg"
            preload="none"
            playsInline
            controls={started}
            tabIndex={started ? 0 : -1}
            aria-label="How aiuxdesign.guide was made, 2 minutes 15 seconds, with captions"
            className="block h-full w-full object-cover"
            style={{ background: NAVY }}
            onPlay={() => once('home_video_started')}
            onEnded={() => once('home_video_finished')}
            onTimeUpdate={e => {
              const now = e.currentTarget.currentTime + 0.1;
              setLine([...CAPTIONS].reverse().find(([at]) => at <= now)?.[1] ?? '');
            }}
          >
            <track kind="captions" src="/videos/casestudy/aiex.vtt" srcLang="en" label="English" />
          </video>

          {!started && (
            <button
              type="button"
              onClick={play}
              aria-label="Watch: Designing and building aiuxdesign.guide, 2 minutes 15 seconds. Cited by ChatGPT, Claude, Perplexity and Google."
              className="group absolute inset-0 flex flex-col items-start p-6 text-left focus:outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:-outline-offset-[6px] focus-visible:outline-white md:p-14"
              style={{
                backgroundColor: NAVY,
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            >
              <span className="block text-xs font-medium uppercase tracking-[0.06em] text-white/60 md:text-sm">Case study</span>
              <span className="mt-4 block max-w-[640px] text-[26px] font-bold leading-[1.25] tracking-[-0.03em] text-white sm:text-[36px] md:mt-6 lg:text-[52px]">
                Designing and building aiuxdesign.guide
              </span>
              <span className="mt-7 hidden text-lg leading-[1.6] text-white/75 md:block">38 AI UX patterns · 3,000+ people a month</span>

              <span className="mt-auto flex w-full flex-wrap items-center justify-between gap-5">
                <span className="inline-flex items-center gap-3.5 text-base font-semibold leading-none text-white">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] motion-reduce:transition-none md:h-[72px] md:w-[72px]">
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill={NAVY}>
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  Watch · 2:15
                </span>
                <span className="hidden flex-wrap items-center gap-x-[22px] gap-y-2.5 text-base font-medium leading-none text-white/85 md:flex">
                  <span className="text-white/60">Cited by</span>
                  {CITED_BY.map(l => (
                    <span key={l.name} className="inline-flex items-center gap-2">
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="#ffffff">
                        <path d={l.path} />
                      </svg>
                      {l.name}
                    </span>
                  ))}
                </span>
              </span>
            </button>
          )}
        </div>

        {started && (
          <p aria-hidden className="!mb-0 min-h-[56px] px-6 pt-3 text-center text-lg font-medium leading-7 text-text-primary md:hidden">
            {line}
          </p>
        )}

        <figcaption className="flex flex-wrap justify-between gap-3 px-6 py-3.5 text-sm text-text-tertiary">
          <span>2:15 · narrated · captions available</span>
          <Link href="/casestudy/aiex" className="font-semibold text-text-primary underline-offset-[3px] hover:underline">
            Read the full case study
          </Link>
        </figcaption>
      </figure>
    </section>
  );
}
