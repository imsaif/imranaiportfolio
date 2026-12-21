'use client';

import { animate, useInView, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import {
  createContext,
  CSSProperties,
  HTMLAttributes,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  MdArrowUpward,
  MdBuild,
  MdCallSplit,
  MdFactCheck,
  MdHearing,
  MdMail,
  MdPerson,
  MdVisibility,
} from 'react-icons/md';

/** How far the nearest Live group has played, from 0 to 1. */
const Played = createContext(1);

/** Plays its numbers and bars once, when it scrolls into view. Reduced motion shows the end state. */
function Live({
  seconds = 0.9,
  steady = false,
  children,
  ...rest
}: { seconds?: number; steady?: boolean; children: ReactNode } & HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const reduce = useReducedMotion();
  const [played, setPlayed] = useState(1);
  useEffect(() => {
    if (reduce) {
      setPlayed(1);
      return;
    }
    if (!inView) {
      setPlayed(0);
      return;
    }
    const run = animate(0, 1, {
      duration: seconds,
      ease: steady ? 'linear' : [0.23, 1, 0.32, 1],
      onUpdate: setPlayed,
    });
    return () => run.stop();
  }, [inView, reduce, seconds, steady]);
  return (
    <div ref={ref} {...rest}>
      <Played.Provider value={played}>{children}</Played.Provider>
    </div>
  );
}

/** Counts up inside the width of its final value, so the text beside it stays still. */
function Num({ to }: { to: number }) {
  return (
    <span className="relative inline-block">
      <span className="invisible">{to.toLocaleString('en-US')}</span>
      <span className="absolute inset-0 text-right">{Math.round(to * useContext(Played)).toLocaleString('en-US')}</span>
    </span>
  );
}

function Grow({
  up = false,
  from = 0,
  until = 1,
  className,
  style,
}: {
  up?: boolean;
  from?: number;
  until?: number;
  className?: string;
  style: CSSProperties;
}) {
  const share = Math.min(1, Math.max(0, (useContext(Played) - from) / (until - from)));
  return (
    <div
      aria-hidden
      className={className}
      style={{
        ...style,
        transform: `${up ? 'scaleY' : 'scaleX'}(${share})`,
        transformOrigin: up ? 'bottom' : 'left',
      }}
    />
  );
}

function Tile({ i, lit, className }: { i: number; lit: number; className: string }) {
  const on = i < Math.round(lit * useContext(Played));
  return <span className={`${className} ${on ? 'bg-white' : 'bg-slate-600'}`} />;
}

/**
 * A wide navy panel that reaches past the text column. Its colours are fixed, and
 * "only light" stops phones with a dark setting from recolouring them.
 */
function Panel({ children, note, bleed = false }: { children: ReactNode; note?: string; bleed?: boolean }) {
  return (
    <figure className="!mb-12 !mt-10 -mx-3 !max-w-none sm:mx-0 md:!mb-16 md:!mt-12">
      <div
        className={`overflow-hidden rounded-xl border border-slate-700 bg-[#162036] p-6 text-white sm:p-10 [&_p]:!mb-0 ${
          bleed ? '!pb-0' : ''
        }`}
        style={{ colorScheme: 'only light' }}
      >
        {children}
      </div>
      {note && <figcaption className="mx-3 mt-4 text-base leading-relaxed text-gray-600 sm:mx-0">{note}</figcaption>}
    </figure>
  );
}

const BIG = 'text-[32px] font-bold leading-none tracking-tight tabular-nums md:text-[38px]';

/** Average Google visits a day, from Search Console. December covers the first 19 days. */
const SEARCH: [string, number][] = [
  ['Nov 2025', 0.6],
  ['Dec', 0.8],
  ['Jan 2026', 2.2],
  ['Feb', 3.0],
  ['Mar', 4.9],
  ['Apr', 5.4],
  ['May', 5.5],
  ['Jun', 7.2],
  ['Jul', 11.0],
  ['Aug', 13.4],
  ['Sep', 17.9],
  ['Oct', 19.4],
  ['Nov', 19.4],
  ['Dec', 22.6],
];

export function SearchChart() {
  return (
    <Panel note="Average visits a day from Google search. December covers the first 19 days.">
      <Live
        role="img"
        aria-label="Average visits a day from Google search, rising from 0.6 in November 2025 to 11.0 in July 2026, 19.4 in November and 22.6 in December so far."
      >
        <div className="flex h-[200px] items-end gap-0.5 border-b border-slate-400 sm:gap-2 md:h-[230px] md:gap-3">
          {SEARCH.map(([m, v], i) => (
            <div key={`${m}-${i}`} className="flex h-full min-w-0 flex-1 flex-col justify-end text-center">
              <span className="mb-1 text-[10px] tabular-nums min-[360px]:text-[11px] text-slate-300 sm:text-base">
                <span className="sm:hidden">{v < 10 ? v.toFixed(1) : Math.round(v)}</span>
                <span className="hidden sm:inline">{v.toFixed(1)}</span>
              </span>
              <Grow up className="rounded-t bg-white" style={{ height: `${(v / 26) * 100}%` }} />
            </div>
          ))}
        </div>
        <div className="mt-3 flex justify-between text-base text-slate-300">
          <span>Nov 2025</span>
          <span>Dec 2026</span>
        </div>
      </Live>
    </Panel>
  );
}

/** Course pages among the 12 most visited, from Clarity: 8 Apr to 7 May, and 22 Nov to 21 Dec 2026. */
const TOP_PAGES: [string, number][] = [
  ['Spring 2026', 1],
  ['December 2026', 6],
];

export function TopPages() {
  return (
    <Panel note="The twelve most visited pages. White blocks are course pages. From Microsoft Clarity, 30 days each time.">
      <div className="space-y-6">
        {TOP_PAGES.map(([when, n]) => (
          <Live key={when} role="img" aria-label={`${when}: ${n} of the 12 most visited pages were course pages.`}>
            <p className="text-lg text-slate-300">
              <span className={`${BIG} text-white`}>
                <Num to={n} />
              </span>{' '}
              of 12, {when}
            </p>
            <div className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-12">
              {Array.from({ length: 12 }, (_, i) => (
                <Tile key={i} i={i} lit={n} className="h-10 rounded md:h-12 " />
              ))}
            </div>
          </Live>
        ))}
      </div>
    </Panel>
  );
}

const DOWNLOADS: [string, number][] = [
  ['18 days before', 8],
  ['18 days after', 23],
];

export function TakeAway() {
  return (
    <Panel note="Skill downloads before and after 3 December 2026, one figure per person. Newsletter clicks cover four weeks.">
      <div className="grid gap-8 sm:grid-cols-2">
        {DOWNLOADS.map(([when, n], row) => (
          <Live key={when} role="img" aria-label={`${when}: ${n} people downloaded skills.`}>
            <span className={`${BIG} text-white`}>
              <Num to={n} />
            </span>
            <p className="mt-2 text-lg text-slate-300">people downloaded skills, {when}</p>
            <div className="mt-4 flex flex-wrap gap-1">
              {Array.from({ length: n }, (_, i) => (
                <MdPerson
                  key={i}
                  aria-hidden
                  className={`h-6 w-6 md:h-8 md:w-8 ${row ? 'text-white' : 'text-slate-400'}`}
                />
              ))}
            </div>
          </Live>
        ))}
      </div>
      <Live
        role="img"
        aria-label="About one in eight newsletter readers clicked a story over four weeks."
        className="mt-7 border-t border-slate-600 pt-7"
      >
        <span className={`${BIG} text-white`}>1 in 8</span>
        <p className="mt-2 text-lg text-slate-300">newsletter readers clicked a story</p>
        <div className="mt-3 grid max-w-[420px] grid-cols-8 gap-1 sm:gap-2">
          {Array.from({ length: 8 }, (_, i) => (
            <MdMail
              key={i}
              aria-hidden
              className={`h-auto w-full max-w-[52px] ${i ? 'text-slate-600' : 'text-white'}`}
            />
          ))}
        </div>
      </Live>
    </Panel>
  );
}

/** The old bar, drawn on a 45-second scale. */
const SCALE = 45;
const at = (s: number) => `${(s / SCALE) * 100}%`;
const STRIPES = 'repeating-linear-gradient(135deg, #94a3b8 0 6px, #475569 6px 12px)';

export function WaitScreen() {
  return (
    <Panel note="The bar covers 45 seconds. The second picture is a simple redraw of the current screen.">
      <div className="grid gap-9 md:grid-cols-2 md:gap-10">
        <Live
          seconds={3}
          steady
          role="img"
          aria-label="Before: the screen promised 10 to 15 seconds. The bar was full after 12 seconds, but the audit took about 40."
        >
          <p className="text-lg text-slate-300">Before, the screen said</p>
          <p className="mt-1 text-[24px] font-bold leading-tight text-white md:text-[30px]">10 to 15 seconds</p>
          <div className="mt-5 flex h-9 overflow-hidden rounded bg-slate-700 md:h-9">
            <Grow until={0.3} className="bg-white" style={{ width: at(12) }} />
            <Grow from={0.3} style={{ width: at(28), background: STRIPES }} />
          </div>
          <div className="mt-3 flex text-base leading-snug text-slate-300">
            Full at 12 seconds, so it looked finished. People waited until about 40.
          </div>
        </Live>
        <Live
          role="img"
          aria-label="Now: the screen says about 40 seconds, and shows an outline of the results in place of a progress bar."
          className="border-t border-slate-600 pt-8 md:border-t-0 md:pt-0"
        >
          <p className="text-lg text-slate-300">Now, the screen says</p>
          <p className="mt-1 text-[24px] font-bold leading-tight text-white md:text-[30px]">about 40 seconds</p>
          <div className="mt-5 rounded-lg bg-white p-5">
            <p className="text-lg font-bold text-gray-900 ">Reading your interface</p>
            <p className="mt-1 text-base text-gray-700">
              Checking it against 38 patterns. This usually takes about 40 seconds.
            </p>
            <div className="mt-4">
              {[0].map(i => (
                <div key={i} className="rounded-lg border border-gray-300 p-4">
                  <div className="h-5 w-1/2 rounded bg-gray-300" />
                  <div className="mt-4 h-3 w-full rounded bg-gray-200" />
                  <div className="mt-2 h-3 w-4/5 rounded bg-gray-200" />
                </div>
              ))}
            </div>
          </div>
          <p className="mt-3 text-base leading-snug text-slate-300">No bar. Just an outline of the results to come.</p>
        </Live>
      </div>
    </Panel>
  );
}

const CLICKS: { name: string; rows: [string, number][] }[] = [
  {
    name: 'Courses',
    rows: [
      ['Jun to Sep', 569],
      ['Sep to Dec', 1200],
    ],
  },
  {
    name: 'Patterns',
    rows: [
      ['Jun to Sep', 454],
      ['Sep to Dec', 478],
    ],
  },
];

export function CoursesVsPatterns() {
  return (
    <Panel note="Visits from Google search, June to December 2026.">
      <div className="grid gap-10 md:grid-cols-2 md:gap-10">
        {CLICKS.map(c => (
          <div key={c.name}>
            <h3 className="text-[22px] font-semibold text-white">{c.name}</h3>
            {c.rows.map(([label, n], i) => (
              <Live
                key={label}
                role="img"
                aria-label={`${c.name}, ${label}: ${n} visits from search.`}
                className="mt-5"
              >
                <p className="text-lg text-slate-300">
                  <span className={`${BIG} ${i ? 'text-white' : 'text-slate-300'}`}>
                    <Num to={n} />
                  </span>{' '}
                  {label}
                </p>
                <Grow
                  className={`mt-3 h-9 rounded md:h-9 ${i ? 'bg-white' : 'bg-slate-400'}`}
                  style={{ width: `${(n / 1200) * 100}%` }}
                />
              </Live>
            ))}
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function CourseFinishers() {
  return (
    <Panel note="Everyone who finished at least one lesson of the evals course. White figures finished all five.">
      <Live
        role="img"
        aria-label="Of 45 people who finished at least one lesson of the evals course, 3 finished all five."
      >
        <span className={`${BIG} text-white`}>
          <Num to={3} /> of 45
        </span>
        <p className="mt-2 text-lg text-slate-300">people finished the whole evals course</p>
        <div className="mt-6 grid grid-cols-9 gap-1 sm:grid-cols-[repeat(15,minmax(0,1fr))] sm:gap-2">
          {Array.from({ length: 45 }, (_, i) => (
            <MdPerson key={i} aria-hidden className={`h-auto w-full ${i < 3 ? 'text-white' : 'text-slate-600'}`} />
          ))}
        </div>
      </Live>
    </Panel>
  );
}

/** The October 2026 audit study. */
const REVIEWS: [string, number, number][] = [
  ['My first pass', 29, 12],
  ['After the second review', 23, 18],
];

export function AuditReviews() {
  return (
    <Panel note="One tile per audit, 41 each time. White tiles failed.">
      <div className="grid gap-8 md:grid-cols-2 md:gap-10">
        {REVIEWS.map(([when, pass, fail]) => (
          <Live key={when} role="img" aria-label={`${when}: ${pass} audits passed and ${fail} failed.`}>
            <p className="text-lg text-slate-300">{when}</p>
            <p className="mt-1 text-white">
              <span className={BIG}>
                <Num to={fail} />
              </span>{' '}
              <span className="text-lg text-slate-300">failed, {pass} passed</span>
            </p>
            <div className="mt-4 grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1 ">
              {Array.from({ length: 41 }, (_, i) => (
                <Tile key={i} i={i} lit={fail} className="aspect-square rounded-sm " />
              ))}
            </div>
          </Live>
        ))}
      </div>
    </Panel>
  );
}

export function Findings() {
  return (
    <Panel note="One tile per finding, marked by hand. White tiles are guesses.">
      <Live role="img" aria-label="Of 116 findings, 94 were guesses.">
        <p className={`${BIG} text-white`}>
          <Num to={94} /> of 116
        </p>
        <p className="mt-2 text-lg text-slate-300">findings were things a screenshot can&rsquo;t show</p>
        <div className="mt-6 grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1 md:grid-cols-[repeat(29,minmax(0,1fr))] md:gap-1.5">
          {Array.from({ length: 116 }, (_, i) => (
            <Tile key={i} i={i} lit={94} className="aspect-square rounded-sm " />
          ))}
        </div>
      </Live>
    </Panel>
  );
}

export function BeforeAfter() {
  return (
    <Panel note="The screenshot I gave the audit, and what it said about it.">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
        <Image
          src="/images/casestudy/aiex/perplexity-answer.png"
          alt="A Perplexity answer about the Beatles with small numbered citations after each paragraph"
          width={400}
          height={305}
          className="w-full rounded-lg border border-slate-600"
        />
        <div className="space-y-8 text-white">
          <div>
            <p className="text-lg text-slate-300">Before, listed as a problem</p>
            <p className="mt-2 text-[20px] leading-snug ">
              &ldquo;there is no hover tooltip showing the source title/snippet inline&rdquo;
            </p>
          </div>
          <div className="border-t border-slate-600 pt-8">
            <p className="text-lg text-slate-300">After, asked as a question</p>
            <p className="mt-2 text-[20px] font-bold leading-snug ">
              &ldquo;Do the inline citation superscripts reveal a source preview card or tooltip on hover on
              desktop?&rdquo;
            </p>
          </div>
        </div>
      </div>
    </Panel>
  );
}

/** Guesses out of all findings, counted by the AI reviewer. */
const RETEST: { name: string; rows: [string, number, number][] }[] = [
  {
    name: '41 screens I used while fixing it',
    rows: [
      ['Before', 93, 116],
      ['After', 73, 107],
    ],
  },
  {
    name: '19 screens it had never seen',
    rows: [
      ['Before', 60, 65],
      ['After', 50, 57],
    ],
  },
];

export function NewScreens() {
  return (
    <Panel note="The bright part is guesses. An AI reviewer did this count. I checked it against my own answers: it caught 41 of 44 guesses, but wrongly flagged 5 of 11 good findings.">
      <div className="grid gap-10 md:grid-cols-2 md:gap-10">
        {RETEST.map(r => (
          <div key={r.name}>
            <h4 className="text-[20px] font-semibold leading-snug text-white ">{r.name}</h4>
            {r.rows.map(([label, n, total], i) => (
              <Live
                key={label}
                role="img"
                aria-label={`${label}: ${n} of ${total} findings were guesses.`}
                className="mt-5"
              >
                <p className="text-lg text-slate-300">
                  <span className={`${BIG} ${i ? 'text-white' : 'text-slate-300'}`}>
                    <Num to={n} />
                  </span>{' '}
                  of {total}, {label.toLowerCase()}
                </p>
                <div className="mt-3 h-9 overflow-hidden rounded bg-slate-600 md:h-9">
                  <Grow
                    className={`h-full ${i ? 'bg-white' : 'bg-slate-400'}`}
                    style={{ width: `${(n / total) * 100}%` }}
                  />
                </div>
              </Live>
            ))}
          </div>
        ))}
      </div>
    </Panel>
  );
}

const HOMEPAGE_OPTIONS = [
  {
    ask: 'Start an audit',
    verdict: 'Moved',
    why: 'It adds friction on the homepage. One user still wanted feedback on their designs, so it has its own page.',
  },
  { ask: 'Download the patterns', verdict: 'Rejected', why: 'It made a simple thing sound complicated.' },
  {
    ask: 'Use these skills',
    verdict: 'Chosen',
    why: 'The same action in simpler words. AI tools already know the word skills, more than patterns.',
  },
];

/** Small redraws of the homepage, one per button we considered. */
export function HomepageOptions() {
  return (
    <Panel note="Simple redraws of the homepage, to compare what each one asked people to do.">
      <ul className="grid gap-7 md:grid-cols-3 md:gap-8">
        {HOMEPAGE_OPTIONS.map(o => {
          const chosen = o.verdict === 'Chosen';
          return (
            <li key={o.ask}>
              <div
                className={`flex h-[136px] flex-col items-center justify-center rounded-lg px-4 md:h-[200px] ${
                  chosen ? 'bg-white' : 'border border-slate-600 bg-slate-800'
                }`}
              >
                <div aria-hidden className={`h-4 w-3/5 rounded ${chosen ? 'bg-slate-300' : 'bg-slate-600'}`} />
                <div aria-hidden className={`mt-3 h-4 w-2/5 rounded ${chosen ? 'bg-slate-300' : 'bg-slate-600'}`} />
                <span
                  className={`mt-4 rounded-lg px-4 py-2 md:mt-6 text-center text-base font-semibold leading-tight ${
                    chosen ? 'bg-[#162036] text-white' : 'border border-slate-400 text-slate-200'
                  }`}
                >
                  {o.ask}
                </span>
              </div>
              <p className="mt-5 text-[22px] font-bold leading-tight text-white md:text-[20px]">{o.verdict}</p>
              <p className="mt-2 text-lg leading-snug text-slate-300">{o.why}</p>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

export function WorkingExample() {
  return (
    <Panel
      bleed
      note="Approve it, reject it, or pass it on. The working version of the Human-in-the-Loop pattern, as it looks today."
    >
      <Image
        src="/images/casestudy/aiex/working-example.png"
        alt="A content moderation queue: the AI flagged a post with 87% confidence, and a person can approve, reject or escalate it"
        width={1144}
        height={1370}
        sizes="(max-width: 600px) 100vw, 480px"
        className="!my-0 mx-auto block w-full max-w-[480px] rounded-t-xl object-cover object-top shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
        style={{ aspectRatio: '1144 / 772', height: 'auto' }}
      />
    </Panel>
  );
}

/** A 1920px-wide site screenshot rising from the bottom of the panel, cropped at a gap in its layout. */
export function SitePicture({ src, alt, note, showTo }: { src: string; alt: string; note: string; showTo: number }) {
  return (
    <Panel note={note} bleed>
      <Image
        src={src}
        alt={alt}
        width={1920}
        height={1200}
        sizes="(max-width: 1100px) 100vw, 720px"
        className="!my-0 block w-full rounded-t-lg object-cover object-top shadow-[0_24px_60px_rgba(0,0,0,0.55)] md:rounded-t-xl"
        style={{ aspectRatio: `1920 / ${showTo}`, height: 'auto' }}
      />
    </Panel>
  );
}

/** 0 to 1 over a slice of the group's play time, slowing towards the end. */
function usePart(from: number, until: number) {
  const time = Math.min(1, Math.max(0, (useContext(Played) - from) / (until - from)));
  return 1 - (1 - time) ** 3;
}

/** A shake that dies away, in degrees. */
function useShake(from: number, degrees: number) {
  const time = Math.min(1, Math.max(0, (useContext(Played) - from) / (1 - from)));
  return Math.sin(time * Math.PI * 8) * (1 - time) * degrees;
}

const LINE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

/** Writes its own headline and columns. */
function NewsIcon() {
  const parts = [usePart(0, 0.4), usePart(0.3, 0.65), usePart(0.5, 0.8), usePart(0.65, 1)];
  const blocks = [
    [6.5, 6.5, 11, 3],
    [6.5, 12, 4.5, 5.5],
    [13, 12, 4.5, 2],
    [13, 15.5, 4.5, 2],
  ];
  return (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" {...LINE} />
      {blocks.map(([x, y, width, height], i) => (
        <rect key={i} x={x} y={y} width={(width ?? 0) * (parts[i] ?? 1)} height={height} fill="currentColor" />
      ))}
    </>
  );
}

/** The hands turn once round, then the bells ring. */
function ClockIcon() {
  const turn = usePart(0, 0.65);
  const ring = useShake(0.55, 9);
  return (
    <>
      <circle cx="12" cy="13" r="8" {...LINE} />
      <path d="M12 13V8.5" {...LINE} transform={`rotate(${turn * 360} 12 13)`} />
      <path d="M12 13l3 2" {...LINE} transform={`rotate(${turn * 30 - 30} 12 13)`} />
      <path d="M2.8 5.4L6.4 2.4M21.2 5.4L17.6 2.4" {...LINE} transform={`rotate(${ring} 12 13)`} />
    </>
  );
}

/** The needle sweeps up from zero. */
function SpeedIcon() {
  const sweep = usePart(0, 0.75);
  const settle = useShake(0.6, 5);
  return (
    <>
      <path d="M5.2 19.5a9.5 9.5 0 1 1 13.6 0z" {...LINE} />
      <path d="M12 14l4-5" {...LINE} strokeWidth={2.6} transform={`rotate(${(sweep - 1) * 125 + settle} 12 14)`} />
      <circle cx="12" cy="14" r="2" fill="currentColor" />
    </>
  );
}

/** The legs and feelers wriggle, then stop. */
function BugIcon() {
  const kick = useShake(0, 20);
  return (
    <>
      <path d="M9.8 7.5L7.8 4.8M14.2 7.5l2-2.7" {...LINE} transform={`rotate(${kick / 3} 12 9)`} />
      {[10, 13.5, 17].map((y, i) => (
        <g key={y}>
          <path d={`M9 ${y}H4`} {...LINE} transform={`rotate(${i % 2 ? -kick : kick} 9 ${y})`} />
          <path d={`M15 ${y}h5`} {...LINE} transform={`rotate(${i % 2 ? -kick : kick} 15 ${y})`} />
        </g>
      ))}
      <rect x="7.5" y="7" width="9" height="13.5" rx="4.5" fill="currentColor" />
      <path d="M10.3 12h3.4M10.3 15.5h3.4" fill="none" stroke="#162036" strokeWidth="1.8" />
    </>
  );
}

const HELPERS = [
  {
    Icon: NewsIcon,
    name: 'Newsletter agent',
    since: 'Dec 2025',
    does: 'Reads the news and writes a draft every day. I review it before it goes out. So far 344 published, and 31 I rejected.',
  },
  {
    Icon: ClockIcon,
    name: 'Newsletter watchdog',
    since: 'Apr 2026',
    does: 'An automatic check. If the day has no draft, it starts one again and emails me.',
  },
  {
    Icon: SpeedIcon,
    name: 'Speed monitor',
    since: 'Jun 2026',
    does: 'An automatic check. It emails me when pages get slow for real visitors.',
  },
  {
    Icon: BugIcon,
    name: 'QA agent',
    since: 'Sep 2026',
    does: 'Works out which pages a change could break, visits them, and reports back. It also checks the whole site weekly.',
  },
];

export function Helpers() {
  return (
    <Panel>
      <ul className="grid gap-8 md:grid-cols-2 md:gap-x-10 md:gap-y-10">
        {HELPERS.map(({ Icon, name, since, does }) => (
          <li key={name} className="!m-0">
            <Live seconds={1.8} steady className="flex gap-4">
              <svg viewBox="0 0 24 24" aria-hidden className="h-11 w-11 shrink-0 text-white md:h-12 md:w-12">
                <Icon />
              </svg>
              <div className="min-w-0 flex-1">
                <h3 className="!m-0 text-[20px] font-semibold leading-tight text-white">{name}</h3>
                <p className="!m-0 !mt-1 text-base leading-snug text-slate-300">Since {since}</p>
                <p className="!m-0 !mt-2 text-[17px] leading-snug text-slate-200">{does}</p>
              </div>
            </Live>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

const LOOP = [
  { Icon: MdHearing, name: 'Listen', what: 'Surveys, user messages and Clarity recordings' },
  { Icon: MdCallSplit, name: 'Decide', what: 'Pick one change, and drop what didn\u2019t work' },
  { Icon: MdBuild, name: 'Build', what: 'Make a working version with AI tools' },
  { Icon: MdFactCheck, name: 'Check', what: 'Test it, with agents catching bugs' },
  { Icon: MdVisibility, name: 'Watch', what: 'See what people do' },
];

/** One step of the loop. Its circle fills when the line reaches it, and the line then runs on to the next step. */
function LoopStep({ i, step: { Icon, name, what } }: { i: number; step: (typeof LOOP)[number] }) {
  const reached = useContext(Played) * (LOOP.length + 1) - i;
  const lit = reached >= 0.15;
  const run = Math.min(1, Math.max(0, reached - 0.15));
  const last = i === LOOP.length - 1;
  return (
    <li className="relative !m-0 flex gap-4 pb-9 last:pb-0 md:flex-col md:items-center md:gap-5 md:pb-0 md:text-center">
      {!last && (
        <>
          <span
            aria-hidden
            className="absolute bottom-0 left-[27px] top-14 w-0.5 origin-top bg-slate-400 md:hidden"
            style={{ transform: `scaleY(${run})` }}
          />
          <span
            aria-hidden
            className="absolute left-[calc(50%+28px)] top-[27px] hidden h-0.5 w-[calc(100%-56px)] origin-left bg-slate-400 md:block"
            style={{ transform: `scaleX(${run})` }}
          />
        </>
      )}
      <span
        aria-hidden
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-200 ${
          lit ? 'border-white bg-white text-[#162036]' : 'border-slate-500 text-slate-300'
        }`}
      >
        <Icon className="h-7 w-7" />
      </span>
      <div className="md:px-1">
        <h3 className="!m-0 text-[20px] font-semibold leading-tight text-white">{name}</h3>
        <p className="mt-2 text-[17px] leading-normal text-slate-200 [text-wrap:balance]">{what}</p>
      </div>
    </li>
  );
}

/** The line that runs from the last step back to the first. */
function LoopBack() {
  const share = Math.min(1, Math.max(0, useContext(Played) * (LOOP.length + 1) - LOOP.length));
  return (
    <div className="mt-8 md:relative md:mt-9 md:h-12">
      <div
        aria-hidden
        className="absolute left-[10%] right-[10%] top-0 hidden h-8 rounded-b-xl border-2 border-t-0 border-slate-400 md:block"
        style={{ clipPath: `inset(0 0 0 ${(1 - share) * 100}%)` }}
      />
      <MdArrowUpward
        aria-hidden
        className="absolute left-[10%] top-[-9px] hidden h-6 w-6 -translate-x-[11px] text-slate-300 md:block"
        style={{ opacity: share === 1 ? 1 : 0 }}
      />
      <p className="flex items-center gap-4 text-[17px] leading-snug text-slate-200 md:absolute md:left-1/2 md:top-[18px] md:-translate-x-1/2 md:bg-[#162036] md:px-4">
        <span aria-hidden className="flex w-14 justify-center md:hidden">
          <MdArrowUpward className="h-7 w-7" />
        </span>
        Then repeat
      </p>
    </div>
  );
}

export function WorkLoop() {
  return (
    <Panel>
      <Live seconds={3} steady>
        <div className="md:-mx-6">
          <ol className="!m-0 list-none !p-0 md:grid md:grid-cols-5 md:pt-2">
            {LOOP.map((step, i) => (
              <LoopStep key={step.name} i={i} step={step} />
            ))}
          </ol>
          <LoopBack />
        </div>
      </Live>
    </Panel>
  );
}
