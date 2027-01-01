'use client';

import Image from 'next/image';
import { useState } from 'react';

import { CAP, Screen, TEXT } from '../cognition/parts';

/** Imran's own cropped screenshots of the directory's Usage page. The day is the last day each one counts. */
const DAYS: [number, string][] = [
  [17, '523'],
  [18, '669'],
  [19, '777'],
  [20, '903'],
  [22, '1,274'],
  [25, '1,778'],
  [27, '2,156'],
  [30, '2,880'],
];

const ARROW =
  'flex h-12 w-12 items-center justify-center rounded-full border border-[#8b94a5] bg-white text-[20px] leading-none text-[#162036] transition-colors hover:bg-[#f5f6f8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162036] aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:bg-white';

export default function UsageCarousel() {
  const [i, setI] = useState(0);
  const last = DAYS.length - 1;
  const go = (n: number) => setI(Math.max(0, Math.min(last, n)));
  const [day, count] = DAYS[i]!;

  return (
    <figure aria-label="Usage page screenshots by day" className={`${TEXT} mt-12`}>
      <div className="mb-5 flex items-end justify-between gap-4">
        <p aria-live="polite">
          <span className="block text-[32px] font-bold leading-[1.1] tracking-[-0.01em] text-text-primary md:text-[44px]">
            {count} installs
          </span>
          <span className="mt-1 block text-[17px] text-[#5b6475]">by {day} December 2026</span>
        </p>
        {/* aria-disabled, so keyboard focus stays on the button at either end. */}
        <div className="flex flex-none gap-2">
          <button type="button" aria-label="Earlier day" aria-disabled={i === 0} onClick={() => go(i - 1)} className={ARROW}>
            &larr;
          </button>
          <button type="button" aria-label="Later day" aria-disabled={i === last} onClick={() => go(i + 1)} className={ARROW}>
            &rarr;
          </button>
        </div>
      </div>
      <Screen>
        {/* All the days stay stacked in one cell, so changing day never moves the page. */}
        <div className="grid overflow-hidden p-3">
          {DAYS.map(([d, n], k) => (
            <Image
              key={d}
              src={`/images/casestudy/designwithclaude/dec-${d}.jpg`}
              alt={`The directory’s Usage page, data through ${d} December: ${n} installs`}
              width={1371}
              height={1030}
              sizes="(max-width: 880px) 640px, 832px"
              className={`col-start-1 row-start-1 block aspect-[1371/1030] h-auto w-full min-w-[640px] max-w-none ${k === i ? '' : 'invisible'}`}
            />
          ))}
        </div>
      </Screen>
      <div role="group" aria-label="Choose a day in December" className="mt-5 flex gap-2">
        {DAYS.map(([d], k) => (
          <button
            key={d}
            type="button"
            aria-label={`${d} December`}
            aria-pressed={k === i}
            onClick={() => go(k)}
            className={`min-h-[48px] min-w-0 flex-1 rounded-lg border text-[16px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162036] ${
              k === i ? 'border-[#162036] bg-[#162036] text-white' : 'border-[#8b94a5] bg-white text-[#162036] hover:bg-[#f5f6f8]'
            }`}
          >
            {d}
          </button>
        ))}
      </div>
      <figcaption className={CAP}>
        My own screenshots of the directory&rsquo;s Usage page, cropped. Each date is the last day that page counts.
      </figcaption>
    </figure>
  );
}
