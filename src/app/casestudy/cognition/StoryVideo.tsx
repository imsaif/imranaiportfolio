'use client';

import { track } from '@vercel/analytics';
import { useEffect, useRef, useState } from 'react';

import captions from './story-captions.json';

const CAPTIONS = captions as [number, string][];

/**
 * The case study in under three minutes, in Imran's voice. Nothing downloads until play is pressed.
 * Captions are part of the picture; on phones they would be tiny, so the same words also show below it.
 */
export default function StoryVideo() {
  const box = useRef<HTMLDivElement>(null);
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
        once('cognition_video_seen');
        seen.disconnect();
      },
      { threshold: 0.5 }
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  const play = () => {
    setStarted(true);
    video.current?.focus();
    // If the browser refuses, the normal video controls are already showing.
    video.current?.play().catch(() => undefined);
  };

  return (
    <div ref={box} className="mt-10 md:mt-12">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-[#162036]">
        <video
          ref={video}
          src="/videos/casestudy/cognition/story.mp4"
          poster="/videos/casestudy/cognition/story-poster.jpg"
          preload="none"
          playsInline
          controls={started}
          tabIndex={started ? 0 : -1}
          aria-label="The Cognition case study in under three minutes, in Imran's voice, with clips from NewGlobe's film and captions"
          className="h-full w-full"
          onPlay={() => once('cognition_video_started')}
          onEnded={() => once('cognition_video_finished')}
          onTimeUpdate={e => {
            const now = e.currentTarget.currentTime + 0.1;
            setLine([...CAPTIONS].reverse().find(([at]) => at <= now)?.[1] ?? '');
          }}
        >
          <track kind="captions" src="/videos/casestudy/cognition/story.vtt" srcLang="en" label="English" />
        </video>
        {!started && (
          <button
            type="button"
            onClick={play}
            className="group absolute inset-0 flex items-center justify-center bg-[#162036]/50 focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-white"
          >
            <span className="flex min-h-[56px] items-center gap-3 rounded-full bg-white px-6 text-lg font-medium text-[#162036] transition-colors group-hover:bg-gray-200">
              <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                <path d="M7 4.5v15l12.5-7.5z" />
              </svg>
              Watch the story, 3 minutes
            </span>
          </button>
        )}
      </div>
      {started && (
        <p
          aria-hidden
          className="!mb-0 mt-3 min-h-[56px] text-center text-lg font-medium leading-7 text-gray-900 md:hidden"
        >
          {line}
        </p>
      )}
    </div>
  );
}
