'use client';

import { Lightbox, type LightboxImage } from '@/components/case-studies/Lightbox';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';

import { useRise } from './sections';

/**
 * Staged visuals for the Cognition case study.
 *
 * These are deliberately separate from `Figure` / `TwoUp` in `sections.tsx`.
 * Those two are also imported by the aiex case study, whose images are a
 * different shape (1145x1064 against these 1568x751), so a treatment tuned for
 * one silently damages the other. Rather than fork the behaviour with flags,
 * the staged versions live here and the shared pair stay as they were.
 *
 * The visual idea: figures sit straight on the white page (the warm ground they
 * once had read as muddy, Dec 2026). A thin grey outline and a soft shadow hold
 * the edges of white screens against white.
 */

const STAGE = 'px-6 py-4 sm:px-8 md:px-14';

/**
 * Full-bleed stages run edge to edge, so they carry less side padding — the
 * point of the width is the screenshot, not the ground around it.
 */
const STAGE_FULL = 'px-6 py-4 sm:px-8 md:px-10';

/**
 * The ground runs edge to edge; the screenshot does not. Filling the full width
 * with the image leaves the bone as a thin rim and the screenshot crowds the
 * reader — the band has to be visibly wider than what sits on it for the staging
 * to read at all.
 */
const BLEED_CAP = 'mx-auto max-w-5xl';

/**
 * The card the screenshot sits in. Note the concentric radii: the outer radius
 * minus the padding gives the inner one, so the corners stay parallel instead of
 * drifting apart. 14 - 8 = 6.
 */
const FRAME =
  'rounded-[14px] border border-gray-200 bg-white p-2 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-4px_rgba(16,24,40,0.08),0_24px_48px_-12px_rgba(16,24,40,0.06)]';
const FRAME_HOVER =
  'transition-shadow duration-300 group-hover:shadow-[0_2px_4px_rgba(16,24,40,0.05),0_16px_36px_-6px_rgba(16,24,40,0.12),0_36px_72px_-16px_rgba(16,24,40,0.10)]';
const SCREEN = 'overflow-hidden rounded-[6px] bg-white';

/** Cropped screenshots float on the white page as cards: padding, a soft layered
    shadow and a hairline ring, the same lift the running demos have. */
const CARD =
  'rounded-[16px] bg-white p-3 ring-1 ring-black/[0.04] shadow-[0_1px_2px_rgba(16,24,40,0.05),0_10px_28px_-6px_rgba(16,24,40,0.12),0_28px_56px_-16px_rgba(16,24,40,0.10)] sm:p-4';

const CAPTION = 'mx-auto mt-4 max-w-2xl px-6 text-center text-base leading-relaxed text-gray-600';
const LABEL = 'mt-3 text-sm text-gray-600';

type Size = 'narrow' | 'inset' | 'default' | 'wide' | 'full';

const WIDTH: Record<Size, string> = {
  narrow: 'max-w-3xl',
  inset: 'max-w-4xl',
  default: 'max-w-5xl',
  wide: 'max-w-6xl',
  full: 'max-w-none',
};

/**
 * A staged block's outer shell. At `full` the horizontal padding comes off so the
 * bone ground reaches both edges of the viewport; every other size stays in the
 * page's centred column.
 */
function shell(size: Size) {
  return `mx-auto w-full ${WIDTH[size]} ${size === 'full' ? '' : 'px-6'} pb-10 pt-4`;
}

type Item = {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
  /** A short tag shown in the card's corner, e.g. Before or After. */
  tag?: string;
};

/**
 * A phone bezel drawn in CSS, so the frame is a property of the page rather than
 * something baked into the PNG. Adapted from the frame in the Optum case study,
 * which wraps an iframe at a fixed 375x812. Fixing the screen height there would
 * letterbox these: 488/991 is 0.492 against that frame's 0.462.
 */
function PhoneShell({
  ratio,
  maxWidth,
  children,
}: {
  ratio: string;
  maxWidth?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div
      style={{ maxWidth: maxWidth ?? '300px' }}
      className="relative mx-auto w-full rounded-[2rem] bg-gray-900 p-[10px] shadow-[0_2px_6px_rgba(16,24,40,0.10),0_18px_40px_-8px_rgba(16,24,40,0.22),0_40px_80px_-20px_rgba(16,24,40,0.18)]"
    >
      {/* Side buttons. Purely decorative, so they stay out of the accessibility tree. */}
      <span aria-hidden className="absolute -left-[2px] top-[30%] h-8 w-[3px] rounded-l-md bg-gray-800" />
      <span aria-hidden className="absolute -left-[2px] top-[42%] h-12 w-[3px] rounded-l-md bg-gray-800" />
      <span aria-hidden className="absolute -right-[2px] top-[34%] h-14 w-[3px] rounded-r-md bg-gray-800" />

      <div className="relative overflow-hidden rounded-[22px] bg-white" style={{ aspectRatio: ratio }}>
        {children}
      </div>
    </div>
  );
}

export function PhoneFrame({
  src,
  alt,
  width,
  height,
  sizes,
  onOpen,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  // Explicitly `| undefined`: the project sets exactOptionalPropertyTypes, so a
  // caller forwarding an optional prop through would otherwise not typecheck.
  sizes?: string | undefined;
  onOpen?: (() => void) | undefined;
}) {
  const inner = (
    <PhoneShell ratio={`${width} / ${height}`}>
      <Image src={src} alt={alt} fill sizes={sizes ?? '(max-width: 640px) 100vw, 300px'} className="object-cover" />
    </PhoneShell>
  );

  if (!onOpen) return inner;

  return (
    <button type="button" onClick={onOpen} aria-label={alt} className="group block w-full cursor-zoom-in">
      {inner}
    </button>
  );
}

/**
 * A running prototype on a stage, in place of a screenshot.
 *
 * The prototype is a plain HTML page served from /public and loaded in an
 * iframe — the same arrangement as the Optum receipt demo, which keeps it out of
 * this app's React and Tailwind versions entirely.
 *
 * No zoom affordance and no hover lift: the frame's contents are already
 * interactive, and wrapping them in a button would nest one control inside
 * another. The iframe also needs a height it can fill, hence the ratio on the
 * screen — a percentage height against an auto-height parent collapses to zero.
 */
export function StagedEmbed({
  src,
  title,
  caption,
  ratio,
  size = 'full',
  eager = false,
  device,
  maxWidth,
}: {
  src: string;
  title: string;
  caption: string;
  /** Shape of the frame, e.g. '1568 / 751' — matched to the figures around it. */
  ratio: string;
  size?: Size;
  /** Wrap the running page in a device body rather than the flat card. */
  device?: 'phone';
  /** Only with `device`: how wide the device itself may get. */
  maxWidth?: string;
  /** Set when this is the first thing on the page; lazy-loading it would leave
      the top of the case study empty while it fetches. */
  eager?: boolean;
}) {
  const rise = useRise();
  const full = size === 'full';

  const page = <iframe src={src} title={title} loading={eager ? 'eager' : 'lazy'} className="h-full w-full border-0" />;

  return (
    <motion.figure {...rise} className={shell(size)}>
      <div className={full ? STAGE_FULL : STAGE}>
        {/* Wider than the screenshot blocks. A running interface has a sidebar,
            a thread and a composer all competing for width; at the 1024px the
            still images sit at, the whole thing reads cramped. */}
        <div className={full ? 'mx-auto max-w-[1400px]' : ''}>
          {device === 'phone' ? (
            <PhoneShell ratio={ratio} maxWidth={maxWidth}>
              {page}
            </PhoneShell>
          ) : (
            <div className={FRAME}>
              <div className={SCREEN} style={{ aspectRatio: ratio }}>
                {page}
              </div>
            </div>
          )}
        </div>
      </div>
      <figcaption className={CAPTION}>{caption}</figcaption>
    </motion.figure>
  );
}

/**
 * One screenshot on a stage.
 *
 * `size` is the only thing that varies between blocks. Giving every figure the
 * same width is what makes a run of screenshots read as a contact sheet; varying
 * it is most of the rhythm.
 */
export function StagedFigure({
  src,
  alt,
  caption,
  width,
  height,
  sizes,
  size = 'default',
  priority = false,
  zoom = true,
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  sizes?: string;
  size?: Size;
  priority?: boolean;
  zoom?: boolean;
}) {
  const rise = useRise();
  const [open, setOpen] = useState<number | null>(null);
  const images: LightboxImage[] = [{ src, alt, width, height }];

  const picture = (
    <div className={`${FRAME} ${zoom ? FRAME_HOVER : ''}`}>
      <div className={SCREEN}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes ?? '(max-width: 1024px) 100vw, 1024px'}
          className="h-auto w-full"
        />
      </div>
    </div>
  );

  const full = size === 'full';

  return (
    <motion.figure {...rise} className={shell(size)}>
      <div className={full ? STAGE_FULL : STAGE}>
        <div className={full ? BLEED_CAP : ''}>
          {zoom ? (
            <button
              type="button"
              onClick={() => setOpen(0)}
              aria-label={alt}
              className="group block w-full cursor-zoom-in"
            >
              {picture}
            </button>
          ) : (
            picture
          )}
        </div>
      </div>
      <figcaption className={CAPTION}>{caption}</figcaption>
      <Lightbox images={images} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />
    </motion.figure>
  );
}

/**
 * Two or three screenshots on one stage.
 *
 * `variant` decides what each one sits in:
 *   frame — the white card, for full screens
 *   phone — a CSS phone bezel
 *   bare  — nothing, for UI crops, where a card around a sliver of interface
 *           reads as a mistake rather than as a frame
 *
 * `stacked` lays them out one above the other, each filling the width, for a
 * before/after of the same piece of interface.
 */
export function StagedTwoUp({
  items,
  caption,
  sizes,
  size = 'default',
  variant = 'frame',
  aspect,
  stacked = false,
  zoom = true,
  outline = true,
}: {
  items: Item[];
  caption: string;
  sizes?: string;
  size?: Size;
  variant?: 'frame' | 'phone' | 'bare';
  /**
   * Force every cell to one shape, e.g. '876 / 1356'. Use when a row's exports
   * are near but not identical shapes and the ragged bottom edge is the thing
   * that looks wrong. Images are contained, never cropped.
   */
  aspect?: string;
  stacked?: boolean;
  zoom?: boolean;
  /** Bare crops get a thin outline to hold a white edge on the white page.
      Exports that draw their own device body or icon tile do not need one. */
  outline?: boolean;
}) {
  const rise = useRise();
  const [open, setOpen] = useState<number | null>(null);
  const images: LightboxImage[] = items.map(({ src, alt, width, height }) => ({ src, alt, width, height }));

  const columns = stacked ? '' : items.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2';

  const full = size === 'full';

  return (
    <motion.figure {...rise} className={shell(size)}>
      <div className={full ? STAGE_FULL : STAGE}>
        {/* Phones do not benefit from the full width: two 300px devices in a
            wide field read as lost rather than large. They get the full-bleed
            ground and a tighter cap on the pair itself. */}
        <div
          className={`grid gap-6 ${columns} ${stacked ? 'gap-8' : ''} ${
            full ? (variant === 'phone' ? 'mx-auto max-w-2xl' : BLEED_CAP) : ''
          }`}
        >
          {items.map((item, i) => {
            const trigger = zoom
              ? {
                  onClick: () => setOpen(i),
                  'aria-label': item.alt,
                }
              : null;

            const picture =
              variant === 'phone' ? (
                <PhoneFrame
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes={sizes}
                  onOpen={zoom ? () => setOpen(i) : undefined}
                />
              ) : (
                <div
                  className={
                    variant === 'bare'
                      ? outline
                        ? `${CARD} ${aspect ? '' : 'w-fit max-w-full'}`
                        : ''
                      : `${FRAME} ${zoom ? FRAME_HOVER : ''}`
                  }
                >
                  {item.tag ? (
                    <span className="mb-3 block w-fit rounded-full bg-gray-100 px-2.5 py-0.5 text-[13px] font-medium text-gray-700">
                      {item.tag}
                    </span>
                  ) : null}
                  <div
                    className={`${variant === 'bare' ? 'overflow-hidden rounded-[6px]' : SCREEN} ${aspect ? 'relative' : ''}`}
                    // Bare crops never grow past their own pixel width: stretched, a 1x
                    // export goes soft and grey on a sharp screen.
                    style={
                      aspect
                        ? { aspectRatio: aspect }
                        : variant === 'bare'
                          ? { width: item.width, maxWidth: '100%' }
                          : undefined
                    }
                  >
                    {aspect ? (
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes={sizes ?? '(max-width: 640px) 100vw, 512px'}
                        className="object-contain"
                      />
                    ) : (
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                        sizes={sizes ?? '(max-width: 640px) 100vw, 512px'}
                        className="h-auto w-full"
                      />
                    )}
                  </div>
                </div>
              );

            const body =
              variant === 'phone' || !zoom ? (
                picture
              ) : (
                <button type="button" {...trigger} className="group block w-full cursor-zoom-in">
                  {picture}
                </button>
              );

            return (
              // The frames hug their images rather than being forced to a shared
              // aspect ratio, so nothing is letterboxed or cropped. The labels
              // still line up because each is pushed to the bottom of its cell.
              // Stacked crops both fill the width. They are the same piece of
              // interface captured at two resolutions (1260x108 and 965x83 —
              // near-identical aspect), so filling the width is what makes them
              // the same apparent size. Scaling them by their source widths
              // would preserve the capture difference, not cancel it.
              <div
                key={item.src}
                className={`flex min-w-0 flex-col ${variant === 'bare' ? 'w-fit max-w-full justify-self-center' : ''}`}
              >
                {body}
                <p className={`${LABEL} mt-auto pt-3`}>{item.label}</p>
              </div>
            );
          })}
        </div>
      </div>
      <figcaption className={CAPTION}>{caption}</figcaption>
      <Lightbox images={images} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />
    </motion.figure>
  );
}

/**
 * A window onto the whole design file. The file image is taller than its window
 * and drifts upward as the page scrolls past, so the reader sweeps through it
 * top to bottom. Under reduced motion it sits still, showing the top of the file.
 */
export function FileWindow({
  src,
  alt,
  caption,
  width,
  height,
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  // The image is about twice the window's height; travel covers most of the overflow.
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-48%']);
  const [open, setOpen] = useState<number | null>(null);
  const images: LightboxImage[] = [{ src, alt, width, height }];

  return (
    <figure className="w-full pb-10 pt-4">
      <div className="px-6 py-6 sm:px-8">
        <button
          type="button"
          onClick={() => setOpen(0)}
          aria-label={alt}
          className="mx-auto block w-full cursor-zoom-in"
        >
          <div
            ref={ref}
            className="relative overflow-hidden rounded-[8px] border border-gray-200 bg-[#EBEBEB] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_12px_40px_-12px_rgba(0,0,0,0.18)]"
            style={{ aspectRatio: '16 / 9' }}
          >
            <motion.div style={reduce ? {} : { y }} className="absolute inset-x-0 top-0">
              <Image src={src} alt={alt} width={width} height={height} sizes="100vw" className="h-auto w-full" />
            </motion.div>
          </div>
        </button>
      </div>
      <figcaption className={CAPTION}>{caption}</figcaption>
      <Lightbox images={images} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />
    </figure>
  );
}

/**
 * Every device screen in one row. On a wide screen the section pins while the
 * reader scrolls, the row travels sideways underneath, and the caption swaps
 * to the set nearest the centre. Screens keep one height and are never drawn
 * larger than their own pixels. With reduced motion, or on a phone, nothing
 * pins: the row scrolls sideways by hand and the caption still follows.
 */
type StripGroup = { frame: 'device' | 'none'; caption: string; items: Item[] };

export function DeviceStrip({ groups }: { groups: StripGroup[] }) {
  const reduce = useReducedMotion();
  const outer = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const [wide, setWide] = useState(false);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  const flat = groups.flatMap((g, gi) => g.items.map(item => ({ ...item, frame: g.frame, gi })));
  const images: LightboxImage[] = flat.map(({ src, alt, width, height }) => ({ src, alt, width, height }));
  const pinned = wide && !reduce;

  useEffect(() => {
    const measure = () => {
      setWide(window.matchMedia('(min-width: 768px)').matches);
      if (view.current && track.current) setTravel(Math.max(track.current.scrollWidth - view.current.clientWidth, 0));
    };
    measure();
    // Screens change height once the section pins, so watch the row itself.
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] });
  // Distance read live from the row, so a stale measurement can never leave the
  // last screen short of the window.
  const x = useTransform(scrollYProgress, p => {
    const live = view.current && track.current ? track.current.scrollWidth - view.current.clientWidth : travel;
    return -p * Math.max(live, 0);
  });

  // Which set sits nearest the middle of the window.
  const pick = () => {
    if (!view.current || !track.current) return;
    const mid = view.current.getBoundingClientRect().left + view.current.clientWidth / 2;
    let best = 0;
    let dist = Infinity;
    track.current.querySelectorAll<HTMLElement>('[data-gi]').forEach(el => {
      const r = el.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - mid);
      if (d < dist) {
        dist = d;
        best = Number(el.dataset.gi);
      }
    });
    setActive(best);
  };
  // Read positions on the next frame, after the row has moved.
  useEffect(() => scrollYProgress.on('change', () => requestAnimationFrame(pick)), [scrollYProgress, travel]);

  return (
    <div ref={outer} className="relative w-full" style={pinned ? { height: `calc(100vh + ${travel}px)` } : undefined}>
      <figure className={pinned ? 'sticky top-0 flex h-screen flex-col justify-center pt-16' : 'pb-10 pt-4'}>
        <div ref={view} onScroll={pick} className={pinned ? 'overflow-hidden' : 'overflow-x-auto'}>
          <motion.div
            ref={track}
            style={pinned ? { x } : {}}
            className="flex w-max items-end gap-10 px-6 py-4 md:gap-14 md:px-[12vw]"
          >
            {flat.map((item, i) => {
              const h = `min(${item.height}px, ${pinned ? 'calc(100vh - 300px)' : '520px'})`;
              return (
                <div key={item.src} data-gi={item.gi} className="flex shrink-0 flex-col">
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    aria-label={item.alt}
                    className={`block cursor-zoom-in ${
                      item.frame === 'device'
                        ? 'rounded-[30px] bg-gray-900 p-[9px] shadow-[0_18px_40px_-12px_rgba(16,24,40,0.35)]'
                        : ''
                    }`}
                  >
                    <div
                      className={item.frame === 'device' ? 'overflow-hidden rounded-[22px] bg-white' : ''}
                      style={{ height: h, aspectRatio: `${item.width} / ${item.height}` }}
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                        sizes="420px"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </button>
                  <p className={LABEL}>{item.label}</p>
                </div>
              );
            })}
          </motion.div>
        </div>
        <div className="mx-auto mt-4 grid max-w-2xl px-6" aria-live="polite">
          {groups.map((g, gi) => (
            <figcaption
              key={gi}
              aria-hidden={gi !== active}
              className={`col-start-1 row-start-1 text-center text-base leading-relaxed text-gray-600 transition-opacity duration-300 ${
                gi === active ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {g.caption}
            </figcaption>
          ))}
        </div>
      </figure>
      <Lightbox images={images} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />
    </div>
  );
}

/** Every device screen in one still row, all at the same height. Replaces the
 *  pinned sideways strip: the screens make one point (it works on a budget phone
 *  and on a tablet), so they read better side by side than one at a time. */
export function DeviceRow({ groups }: { groups: StripGroup[] }) {
  const flat = groups.flatMap(g => g.items.map(item => ({ ...item, frame: g.frame })));
  const images: LightboxImage[] = flat.map(({ src, alt, width, height }) => ({ src, alt, width, height }));
  const [open, setOpen] = useState<number | null>(null);
  return (
    <figure className="mx-auto !my-14 w-full max-w-[1400px] px-6">
      <ul className="flex flex-wrap items-end justify-center gap-x-4 gap-y-6" role="list">
        {flat.map((item, i) => (
          <li key={item.src} className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Enlarge: ${item.alt}`}
              className={
                item.frame === 'device'
                  ? 'overflow-hidden rounded-[14px] border-[5px] border-gray-900 bg-gray-900'
                  : 'overflow-hidden rounded-lg'
              }
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 1024px) 360px, 240px"
                className="block h-[220px] w-auto md:h-[420px] lg:h-[520px]"
              />
            </button>
            <span className="mt-2 text-xs text-gray-600">{item.label}</span>
          </li>
        ))}
      </ul>
      <figcaption className="mx-auto mt-6 max-w-[720px] text-center text-sm leading-relaxed text-gray-600">
        {groups.map(g => g.caption).join(' ')}
      </figcaption>
      <Lightbox images={images} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />
    </figure>
  );
}
