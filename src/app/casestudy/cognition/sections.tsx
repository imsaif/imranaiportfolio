'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { ReactNode } from 'react';

/**
 * Small, shared pieces for the Cognition case study.
 *
 * The page deliberately runs long on images and short on prose. The product's
 * own design principle was "calm, editorial", and the write-up holds to it.
 */

/**
 * The shared scroll-reveal. Exported so the staged visuals in `visuals.tsx` move
 * on exactly the same contract as the prose sections rather than drifting into a
 * second, slightly-different reveal.
 *
 * Under `prefers-reduced-motion` the translation is dropped entirely — not
 * shortened. A 24px lurch is still a lurch at 0.2s.
 */
export function useRise() {
  const reduce = useReducedMotion();
  return reduce
    ? {
        initial: { opacity: 1, y: 0 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0 },
      }
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-80px' },
        transition: { duration: 0.5 },
      };
}

export function Section({
  index,
  title,
  className = 'pb-8 pt-16 md:pb-10 md:pt-24',
  children,
}: {
  index: string;
  title: string;
  /** Space above and below. The aiux page passes a roomier set. */
  className?: string;
  children: ReactNode;
}) {
  const rise = useRise();
  return (
    <motion.section {...rise} className={`mx-auto w-full max-w-[820px] px-6 ${className}`}>
      <div className="mb-8 flex items-baseline gap-4">
        <span className="font-mono text-sm tabular-nums text-text-tertiary">{index}</span>
        <h2 className="text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-text-primary md:text-[32px]">
          {title}
        </h2>
      </div>
      <div className="space-y-6 text-[18px] leading-[1.65] tracking-[-0.01em] text-text-secondary md:text-[20px]">
        {children}
      </div>
    </motion.section>
  );
}

export function Figure({
  src,
  alt,
  caption,
  priority = false,
  width = 1459,
  height = 812,
  narrow = false,
}: {
  src: string;
  alt: string;
  caption: string;
  priority?: boolean;
  // The dimensions reserve the layout box before the image loads. They default
  // to the original exports' 1459x812, so existing callers are unchanged, but
  // any caller whose asset is a different shape should pass its real size —
  // otherwise the reserved box is wrong and the page shifts as it loads.
  width?: number;
  height?: number;
  /** Small or tall captures: hold them to the text column instead of stretching them. */
  narrow?: boolean;
}) {
  const rise = useRise();
  return (
    <motion.figure {...rise} className={`mx-auto w-full ${narrow ? 'max-w-[820px]' : 'max-w-5xl'} px-6 py-10`}>
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          className="h-auto w-full"
          sizes="(max-width: 1024px) 100vw, 1024px"
        />
      </div>
      <figcaption className="mx-auto mt-3 max-w-2xl text-center text-base leading-relaxed text-gray-600">
        {caption}
      </figcaption>
    </motion.figure>
  );
}

/**
 * Two frames side by side, each with its own small label. For before/after
 * pairs where the difference is the point and a single image cannot show it.
 */
export function TwoUp({
  items,
  caption,
  stacked = false,
}: {
  items: { src: string; alt: string; label: string; width?: number; height?: number }[];
  caption: string;
  stacked?: boolean;
}) {
  const rise = useRise();
  const columns = stacked ? '' : items.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2';
  return (
    <motion.figure {...rise} className="mx-auto w-full max-w-5xl px-6 py-10">
      <div className={`grid gap-5 ${columns}`}>
        {items.map(item => (
          // Grid cells stretch to the tallest item, so the frame boxes match
          // even when the exports do not share an aspect ratio. Each image is
          // contained inside its box rather than cropped, and the labels sit on
          // one line because the boxes end at the same place.
          <div key={item.src} className={stacked ? undefined : 'flex h-full flex-col'}>
            <div
              className={`flex items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm ${stacked ? '' : 'flex-1'}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width ?? 1570}
                height={item.height ?? 751}
                className={stacked ? 'h-auto w-full' : 'h-full w-full object-contain'}
                sizes="(max-width: 640px) 100vw, 512px"
              />
            </div>
            <p className="mt-2 text-sm text-gray-600">{item.label}</p>
          </div>
        ))}
      </div>
      <figcaption className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-gray-600">
        {caption}
      </figcaption>
    </motion.figure>
  );
}

export function Pull({ children, cite }: { children: ReactNode; cite?: string }) {
  const rise = useRise();
  return (
    <motion.blockquote
      {...rise}
      className="mx-auto w-full max-w-5xl border-l-2 border-gray-900 px-6 py-3 pl-8 md:pl-10"
    >
      <p className="max-w-4xl text-[26px] font-medium leading-[1.3] tracking-[-0.02em] text-text-primary md:text-[34px]">
        {children}
      </p>
      {cite ? <cite className="mt-5 block text-sm not-italic text-gray-600">{cite}</cite> : null}
    </motion.blockquote>
  );
}

export function Readers({ items }: { items: { who: string; need: string; constraint: string }[] }) {
  const rise = useRise();
  return (
    <motion.ul
      {...rise}
      className="mx-auto grid w-full max-w-5xl gap-px overflow-hidden rounded-lg border border-gray-200 bg-gray-200 sm:grid-cols-3"
    >
      {items.map(item => (
        <li key={item.who} className="flex flex-col gap-3 bg-white p-7 md:p-8">
          <span className="text-[19px] font-bold leading-snug tracking-[-0.01em] text-text-primary md:text-[20px]">
            {item.who}
          </span>
          <span className="text-[16px] leading-[1.6] tracking-[-0.01em] text-text-secondary md:text-[17px]">
            {item.need}
          </span>
          <span className="mt-auto pt-4 text-sm text-gray-600">{item.constraint}</span>
        </li>
      ))}
    </motion.ul>
  );
}

export function Steps({ items }: { items: { label: string; body: string }[] }) {
  return (
    <ol className="space-y-7 border-l border-gray-200 pl-7">
      {items.map((item, i) => (
        <li key={item.label} className="relative">
          {/* Centred on the rule horizontally (half the 28px indent plus half the
              24px marker). Vertically: the label's first line is 19px x 1.4, so its
              centre sits at 13.3px and the 24px marker starts 1px down. An `em`
              offset would resolve against the marker's own 11px font, not the
              label's, so this is deliberately a fixed value. */}
          <span className="absolute -left-[40px] top-px flex h-6 w-6 items-center justify-center rounded-full border border-gray-300 bg-white font-mono text-[11px] tabular-nums text-text-tertiary">
            {i + 1}
          </span>
          <p className="text-[18px] font-semibold leading-[1.4] tracking-[-0.01em] text-text-primary md:text-[19px]">
            {item.label}
          </p>
          <p className="mt-2 text-[17px] leading-[1.6] text-text-secondary md:text-[18px]">{item.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function Shipped({ built, notBuilt }: { built: string[]; notBuilt?: string[] }) {
  return (
    <div className={notBuilt?.length ? 'grid gap-8 sm:grid-cols-2' : ''}>
      <div>
        <h3 className="mb-3 text-sm font-medium text-gray-600">Built</h3>
        <ul className="space-y-2">
          {built.map(b => (
            <li key={b} className="flex gap-2 text-[15px] text-gray-700">
              <span aria-hidden className="text-gray-500">
                &#8212;
              </span>
              {b}
            </li>
          ))}
        </ul>
      </div>
      {notBuilt?.length ? (
        <div>
          <h3 className="mb-3 text-sm font-medium text-gray-600">Scoped, and next</h3>
          <ul className="space-y-2">
            {notBuilt.map(b => (
              <li key={b} className="flex gap-2 text-[15px] text-gray-500">
                <span aria-hidden className="text-gray-400">
                  &#8212;
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
