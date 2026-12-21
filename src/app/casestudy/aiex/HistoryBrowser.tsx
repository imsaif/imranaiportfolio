'use client';

import { track } from '@vercel/analytics';
import Image from 'next/image';
import { KeyboardEvent, useEffect, useRef, useState } from 'react';

type Verdict = 'Worked' | 'Partly worked' | 'Did not work' | 'Promising start';

type Stop = {
  date: string;
  title: string;
  image: string;
  alt: string;
  caption: string;
  why: string;
  result: string;
  verdict: Verdict;
  /** What the step was, drawn on a 24px grid. */
  icon: string;
};

const DIR = '/images/casestudy/aiex/history/';

/** Each picture is the real site at that time. Dates come from the project's own change history. */
const STOPS: Stop[] = [
  {
    date: 'Apr 2025',
    title: 'A library of examples',
    image: '2025-04-home.jpg',
    alt: 'The first homepage: Discover AI Design Inspiration and Patterns, in pink and purple',
    caption: 'Homepage, April 2025',
    why: 'I wanted to see how other people design for AI, and could not find a reference that showed it.',
    result: 'My assumption that patterns would help designers was wrong. A picture cannot show how AI behaves.',
    icon: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    verdict: 'Did not work',
  },
  {
    date: 'Aug 2025',
    title: 'Demos you can try',
    image: '2025-11-demo.jpg',
    alt: 'A working content moderation queue with approve, reject and escalate buttons',
    caption: 'Human-in-the-Loop pattern page, November 2025',
    why: 'You cannot tell from a still picture what happens when a person disagrees with the AI.',
    result: 'Every pattern got a working example. Visits from search still stayed flat in 2026.',
    icon: 'M4 4l7 17 2.5-7.5L21 11z',
    verdict: 'Partly worked',
  },
  {
    date: 'Oct 2025',
    title: 'Courses',
    image: '2025-11-courses.jpg',
    alt: 'The first courses page: Master AI Design Tools, with guides for Claude Code, Cursor and Copilot',
    caption: 'Courses page, November 2025',
    why: 'People needed to learn from the basics. In a survey, over 60% wanted help closing the gap between design and engineering.',
    result:
      'Courses became the main way people find the site. Search visits doubled, from 569 to 1,200 in three months.',
    icon: 'M12 7v14 M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z',
    verdict: 'Worked',
  },
  {
    date: 'Nov 2025',
    title: 'An audit tool',
    image: '2025-12-audit.jpg',
    alt: 'The first audit tool, with a box to drop a screenshot into',
    caption: 'Audit page, December 2025',
    why: 'I wanted to know if one system could read any screen against every pattern and say something useful.',
    result:
      'It worked, but it guessed. I later checked 116 of its findings, and 94 were about things a screenshot cannot show.',
    icon: 'M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0z M21 21l-4.3-4.3',
    verdict: 'Partly worked',
  },
  {
    date: 'May 2026',
    title: 'The audit moves to the front',
    image: '2026-06-home.jpg',
    alt: 'Homepage with the headline Free AI UX Audit Tool',
    caption: 'Homepage, June 2026',
    why: 'My notes said nobody else offered a free audit like it, so I put it first.',
    result:
      'Few people looked for it. It got 12 visits from search in six months. One user said they would try it once and never come back.',
    icon: 'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
    verdict: 'Did not work',
  },
  {
    date: 'Aug 2026',
    title: 'Skills arrive',
    image: '2026-10-home.jpg',
    alt: 'Homepage with the headline Turn Your Design Into Claude Skills',
    caption: 'Homepage, October 2026',
    why: 'A later survey asked for help turning the patterns into Claude skills people could use while working.',
    result: 'The headline changed to skills, but the page still opened with the audit.',
    icon: 'M10 4a2 2 0 1 1 4 0v1h4a1 1 0 0 1 1 1v4h1a2 2 0 1 1 0 4h-1v5a1 1 0 0 1-1 1h-4v-1a2 2 0 1 0-4 0v1H6a1 1 0 0 1-1-1v-4h1a2 2 0 1 0 0-4H5V6a1 1 0 0 1 1-1h4z',
    verdict: 'Partly worked',
  },
  {
    date: 'Dec 2026',
    title: 'Skills lead',
    image: '2026-12-home.jpg',
    alt: 'Homepage with the headline AIUX skills for your AI tool',
    caption: 'Homepage, December 2026',
    why: 'I was asking people to download patterns. A user told me to simply say these are skills, because that is what they are.',
    result:
      'In the first 18 days, 23 people downloaded skills, up from 8 in the 18 days before. I also stopped asking for an email.',
    icon: 'M12 3v12 M7 10l5 5 5-5 M4 17v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3',
    verdict: 'Promising start',
  },
];

function Arrow({ d }: { d: string }) {
  return (
    <svg
      aria-hidden
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

export default function HistoryBrowser() {
  const [at, setAt] = useState(0);
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const sent = useRef(new Set<string>());
  const visited = useRef(new Set([0]));
  const stop = STOPS[at] as Stop;

  const once = (name: string) => {
    if (sent.current.has(name)) return;
    sent.current.add(name);
    track(name);
  };

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        once('aiux_history_seen');
        io.disconnect();
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (i: number, focus = false) => {
    const next = Math.max(0, Math.min(STOPS.length - 1, i));
    if (next === at) return;
    setAt(next);
    once('aiux_history_started');
    visited.current.add(next);
    if (visited.current.size === STOPS.length) once('aiux_history_finished');
    const tab = tabs.current[next];
    if (focus) tab?.focus({ preventScroll: true });
    // Slide the date row only; never move the page.
    const row = tab?.parentElement;
    if (tab && row) row.scrollLeft = tab.offsetLeft - (row.clientWidth - tab.clientWidth) / 2;
  };

  const onKey = (e: KeyboardEvent) => {
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: STOPS.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    go(to, true);
  };

  const step =
    'flex h-12 w-12 items-center justify-center rounded-lg border border-gray-400 text-gray-900 transition-colors ' +
    'hover:border-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ' +
    'focus-visible:outline-gray-900 aria-disabled:cursor-default aria-disabled:border-gray-200 ' +
    'aria-disabled:text-gray-500';

  return (
    <section ref={root} aria-labelledby="history-title" className="mx-auto mt-16 w-full max-w-6xl scroll-mt-24 px-6">
      <h2 id="history-title" className="text-2xl font-bold tracking-tight text-gray-900 md:text-[32px]">
        Go back in time
      </h2>
      <p className="mt-3 text-[18px] leading-relaxed text-gray-700">
        Pick a date to see how the product looked, why I changed it and whether it worked.
      </p>

      <div className="mt-6 overflow-hidden rounded-xl border border-gray-300 bg-white">
        <div
          role="tablist"
          aria-label="Dates"
          className="relative flex overflow-x-auto bg-gray-100 px-2 pt-2 shadow-[inset_0_-1px_0_#d1d5db] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {STOPS.map((s, i) => (
            <button
              key={s.date}
              ref={el => {
                tabs.current[i] = el;
              }}
              id={`history-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === at}
              aria-controls="history-panel"
              tabIndex={i === at ? 0 : -1}
              onClick={() => go(i)}
              onKeyDown={onKey}
              className={`relative flex min-h-[80px] min-w-[124px] flex-1 flex-col items-center gap-2 whitespace-nowrap rounded-t-[10px] border border-b-0 pt-3 text-base transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gray-900 ${
                i === at
                  ? 'border-gray-300 bg-white font-bold text-gray-900'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {/* The timeline. It stops at the selected tab, and at the first and last icons. */}
              {i !== at && (
                <span
                  aria-hidden
                  className={`absolute top-6 h-0.5 bg-gray-400 ${i === 0 ? 'left-1/2' : '-left-px'} ${
                    i === STOPS.length - 1 ? 'right-1/2' : '-right-px'
                  }`}
                />
              )}
              <span
                className={`relative flex h-[26px] w-[46px] items-center justify-center ${i === at ? '' : 'bg-gray-100'}`}
              >
                <svg
                  aria-hidden
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={i === at ? 2.25 : 1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={s.icon} />
                </svg>
              </span>
              {s.date}
            </button>
          ))}
        </div>

        <div className="grid gap-x-8 gap-y-6 p-4 md:p-6 md:grid-cols-[3fr_2fr]">
          <div id="history-panel" role="tabpanel" aria-labelledby={`history-tab-${at}`} className="contents">
            <div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-gray-300 bg-gray-50">
                {STOPS.map((s, i) =>
                  // Keep neighbours loaded so stepping never flashes empty.
                  Math.abs(i - at) <= 1 ? (
                    <Image
                      key={s.image}
                      src={DIR + s.image}
                      alt={i === at ? s.alt : ''}
                      aria-hidden={i !== at}
                      fill
                      sizes="(min-width: 1152px) 660px, (min-width: 768px) 60vw, 100vw"
                      className={`object-cover object-top transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                        i === at ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  ) : null
                )}
              </div>
              <p className="mt-2 text-base text-gray-600">{stop.caption}</p>
            </div>

            <div className="flex flex-col">
              <h3 className="!mb-0 text-[24px] font-bold leading-tight tracking-tight md:text-[30px] text-gray-900">
                {stop.title}
              </h3>
              <p className="!mb-0 mt-3 text-[18px] font-semibold text-gray-900">{stop.verdict}</p>
              <h4 className="!mb-0 mt-5 border-t border-gray-300 pt-4 text-[17px] font-bold text-gray-900">Why</h4>
              <p className="!mb-0 mt-1 text-[17px] leading-relaxed text-gray-700">{stop.why}</p>
              <h4 className="!mb-0 mt-4 border-t border-gray-300 pt-4 text-[17px] font-bold text-gray-900">
                What happened
              </h4>
              <p className="!mb-0 mt-1 text-[17px] leading-relaxed text-gray-700">{stop.result}</p>
              <div className="mt-auto flex items-center gap-3 pt-6">
                <button
                  type="button"
                  aria-label="Earlier"
                  className={step}
                  aria-disabled={at === 0}
                  onClick={() => go(at - 1)}
                >
                  <Arrow d="M19 12H5 M12 19l-7-7 7-7" />
                </button>
                <button
                  type="button"
                  aria-label="Later"
                  className={step}
                  aria-disabled={at === STOPS.length - 1}
                  onClick={() => go(at + 1)}
                >
                  <Arrow d="M5 12h14 M12 5l7 7-7 7" />
                </button>
                <span className="ml-2 text-base tabular-nums text-gray-600">
                  {at + 1} of {STOPS.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
