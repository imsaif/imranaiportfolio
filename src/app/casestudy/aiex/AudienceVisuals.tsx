import Image from 'next/image';
import { ReactNode } from 'react';
import { MdMail, MdPerson } from 'react-icons/md';

/** A wide panel that reaches past the text column on large screens. */
function Panel({ children, note }: { children: ReactNode; note: string }) {
  return (
    <figure className="!mb-10 lg:-mx-16 xl:-mx-[126px]">
      <div className="rounded-xl bg-gray-100 p-5 sm:p-8 md:p-12">{children}</div>
      <figcaption className="mt-3 text-base leading-relaxed text-gray-600">{note}</figcaption>
    </figure>
  );
}

const BIG = 'text-[44px] font-bold leading-none tracking-tight tabular-nums md:text-[64px]';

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
      <div
        role="img"
        aria-label="Average visits a day from Google search, rising from 0.6 in November 2025 to 11.0 in July 2026, 19.4 in November and 22.6 in December so far."
      >
        <div className="flex h-[280px] items-end gap-1 border-b border-gray-500 sm:gap-2 md:h-[400px] md:gap-3">
          {SEARCH.map(([m, v], i) => (
            <div key={`${m}-${i}`} className="flex h-full min-w-0 flex-1 flex-col justify-end text-center">
              <span className="mb-1 text-[11px] tabular-nums text-gray-700 sm:text-base">
                <span className="sm:hidden">{v < 10 ? v.toFixed(1) : Math.round(v)}</span>
                <span className="hidden sm:inline">{v.toFixed(1)}</span>
              </span>
              <div className="rounded-t bg-gray-900" style={{ height: `${(v / 26) * 100}%` }} />
            </div>
          ))}
        </div>
        <div className="mt-3 flex justify-between text-base text-gray-700">
          <span>Nov 2025</span>
          <span>Dec 2026</span>
        </div>
      </div>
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
    <Panel note="The twelve most visited pages. Dark blocks are course pages. From Microsoft Clarity, 30 days each time.">
      <div className="space-y-10">
        {TOP_PAGES.map(([when, n]) => (
          <div key={when} role="img" aria-label={`${when}: ${n} of the 12 most visited pages were course pages.`}>
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 text-gray-900">
              <span className="text-lg font-medium md:text-xl">{when}</span>
              <span>
                <span className={BIG}>{n}</span> <span className="text-lg text-gray-700">of 12</span>
              </span>
            </div>
            <div className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-12">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} className={`h-14 rounded md:h-24 ${i < n ? 'bg-gray-900' : 'bg-gray-300'}`} />
              ))}
            </div>
          </div>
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
      <div className="grid gap-10 sm:grid-cols-2">
        {DOWNLOADS.map(([when, n], row) => (
          <div key={when} role="img" aria-label={`${when}: ${n} people downloaded skills.`}>
            <span className={`${BIG} text-gray-900`}>{n}</span>
            <p className="mt-2 text-lg text-gray-700">people downloaded skills, {when}</p>
            <div className="mt-4 flex flex-wrap gap-1">
              {Array.from({ length: n }, (_, i) => (
                <MdPerson
                  key={i}
                  aria-hidden
                  className={`h-8 w-8 md:h-10 md:w-10 ${row ? 'text-gray-900' : 'text-gray-500'}`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div
        role="img"
        aria-label="About one in eight newsletter readers clicked a story over four weeks."
        className="mt-10 border-t border-gray-300 pt-10"
      >
        <span className={`${BIG} text-gray-900`}>1 in 8</span>
        <p className="mt-2 text-lg text-gray-700">newsletter readers clicked a story</p>
        <div className="mt-4 grid grid-cols-8 gap-1 sm:gap-3">
          {Array.from({ length: 8 }, (_, i) => (
            <MdMail
              key={i}
              aria-hidden
              className={`h-auto w-full max-w-[88px] ${i ? 'text-gray-300' : 'text-gray-900'}`}
            />
          ))}
        </div>
      </div>
    </Panel>
  );
}

/** The old bar, drawn on a 45-second scale. */
const SCALE = 45;
const at = (s: number) => `${(s / SCALE) * 100}%`;
const STRIPES = 'repeating-linear-gradient(135deg, #9ca3af 0 6px, #e5e7eb 6px 12px)';

export function WaitScreen() {
  return (
    <Panel note="The bar covers 45 seconds. The second picture is a simple redraw of the current screen.">
      <div className="space-y-12">
        <div
          role="img"
          aria-label="Before: the screen promised 10 to 15 seconds. The bar was full after 12 seconds, but the audit took about 40."
        >
          <p className="text-lg text-gray-700">Before, the screen said</p>
          <p className="mt-1 text-[26px] font-bold leading-tight text-gray-900 md:text-[40px]">10 to 15 seconds</p>
          <div className="mt-5 flex h-14 overflow-hidden rounded bg-white md:h-20">
            <span className="bg-gray-900" style={{ width: at(12) }} />
            <span style={{ width: at(28), background: STRIPES }} />
          </div>
          <div className="mt-3 flex text-base leading-snug text-gray-700">
            <span className="pr-3" style={{ width: at(12) }}>
              Full at 12s
            </span>
            <span className="flex-1">Looked finished, but people waited until about 40s</span>
          </div>
        </div>
        <div
          role="img"
          aria-label="Now: the screen says about 40 seconds, and shows an outline of the results in place of a progress bar."
          className="border-t border-gray-300 pt-12"
        >
          <p className="text-lg text-gray-700">Now, the screen says</p>
          <p className="mt-1 text-[26px] font-bold leading-tight text-gray-900 md:text-[40px]">about 40 seconds</p>
          <div className="mt-5 rounded-lg bg-white p-5 md:p-8">
            <p className="text-lg font-bold text-gray-900 md:text-xl">Reading your interface</p>
            <p className="mt-1 text-base text-gray-700">
              Checking it against 38 patterns. This usually takes about 40 seconds.
            </p>
            <div className="mt-6 space-y-4">
              {[0, 1].map(i => (
                <div key={i} className="rounded-lg border border-gray-300 p-5">
                  <div className="h-5 w-1/2 rounded bg-gray-300" />
                  <div className="mt-4 h-3 w-full rounded bg-gray-200" />
                  <div className="mt-2 h-3 w-4/5 rounded bg-gray-200" />
                </div>
              ))}
            </div>
          </div>
          <p className="mt-3 text-base leading-snug text-gray-700">No bar. Just an outline of the results to come.</p>
        </div>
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
      <div className="grid gap-14 md:grid-cols-2 md:gap-12">
        {CLICKS.map(c => (
          <div key={c.name}>
            <h3 className="text-[24px] font-semibold text-gray-900 md:text-[28px]">{c.name}</h3>
            {c.rows.map(([label, n], i) => (
              <div key={label} className="mt-7">
                <p className="text-lg text-gray-700">{label}</p>
                <p className={`mt-1 ${BIG} ${i ? 'text-gray-900' : 'text-gray-600'}`}>{n.toLocaleString('en-US')}</p>
                <div
                  aria-hidden
                  className={`mt-3 h-14 rounded md:h-20 ${i ? 'bg-gray-900' : 'bg-gray-400'}`}
                  style={{ width: `${(n / 1200) * 100}%` }}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function CourseFinishers() {
  return (
    <Panel note="Everyone who finished at least one lesson of the evals course. Dark figures finished all five.">
      <div
        role="img"
        aria-label="Of 45 people who finished at least one lesson of the evals course, 3 finished all five."
      >
        <span className={`${BIG} text-gray-900`}>3 of 45</span>
        <p className="mt-2 text-lg text-gray-700">people finished the whole evals course</p>
        <div className="mt-6 grid grid-cols-9 gap-1 sm:grid-cols-[repeat(15,minmax(0,1fr))] sm:gap-2">
          {Array.from({ length: 45 }, (_, i) => (
            <MdPerson key={i} aria-hidden className={`h-auto w-full ${i < 3 ? 'text-gray-900' : 'text-gray-400'}`} />
          ))}
        </div>
      </div>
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
    <Panel note="One tile per audit, 41 each time. Dark tiles failed.">
      <div className="space-y-12">
        {REVIEWS.map(([when, pass, fail]) => (
          <div key={when} role="img" aria-label={`${when}: ${pass} audits passed and ${fail} failed.`}>
            <p className="text-lg text-gray-700">{when}</p>
            <p className="mt-1 text-gray-900">
              <span className={BIG}>{fail}</span> <span className="text-lg text-gray-700">failed, {pass} passed</span>
            </p>
            <div className="mt-4 grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1 md:grid-cols-[repeat(21,minmax(0,1fr))] md:gap-2">
              {Array.from({ length: 41 }, (_, i) => (
                <span key={i} className={`aspect-square rounded-sm ${i < fail ? 'bg-gray-900' : 'bg-gray-300'}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export function Findings() {
  return (
    <Panel note="One tile per finding, marked by hand. Dark tiles are guesses.">
      <div role="img" aria-label="Of 116 findings, 94 were guesses.">
        <p className={`${BIG} text-gray-900`}>94 of 116</p>
        <p className="mt-2 text-lg text-gray-700">findings were things a screenshot can&rsquo;t show</p>
        <div className="mt-6 grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1 md:grid-cols-[repeat(29,minmax(0,1fr))] md:gap-1.5">
          {Array.from({ length: 116 }, (_, i) => (
            <span key={i} className={`aspect-square rounded-sm ${i < 94 ? 'bg-gray-900' : 'bg-gray-300'}`} />
          ))}
        </div>
      </div>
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
          className="w-full rounded-lg border border-gray-300"
        />
        <div className="space-y-8 text-gray-900">
          <div>
            <p className="text-lg text-gray-700">Before, listed as a problem</p>
            <p className="mt-2 text-[20px] leading-snug md:text-[24px]">
              &ldquo;there is no hover tooltip showing the source title/snippet inline&rdquo;
            </p>
          </div>
          <div className="border-t border-gray-400 pt-8">
            <p className="text-lg text-gray-700">After, asked as a question</p>
            <p className="mt-2 text-[20px] font-bold leading-snug md:text-[24px]">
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
    <Panel note="The filled part is guesses. An AI reviewer did this count. I checked it against my own answers: it caught 41 of 44 guesses, but wrongly flagged 5 of 11 good findings.">
      <div className="grid gap-14 md:grid-cols-2 md:gap-12">
        {RETEST.map(r => (
          <div key={r.name}>
            <h4 className="text-[20px] font-semibold leading-snug text-gray-900 md:text-[22px]">{r.name}</h4>
            {r.rows.map(([label, n, total], i) => (
              <div
                key={label}
                role="img"
                aria-label={`${label}: ${n} of ${total} findings were guesses.`}
                className="mt-7"
              >
                <p className="text-lg text-gray-700">{label}</p>
                <p className={`mt-1 ${i ? 'text-gray-900' : 'text-gray-600'}`}>
                  <span className={BIG}>{n}</span> <span className="text-lg text-gray-700">of {total}</span>
                </p>
                <div className="mt-3 h-14 overflow-hidden rounded bg-gray-300 md:h-20">
                  <div
                    className={`h-full ${i ? 'bg-gray-900' : 'bg-gray-500'}`}
                    style={{ width: `${(n / total) * 100}%` }}
                  />
                </div>
              </div>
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
      <ul className="grid gap-12 md:grid-cols-3 md:gap-8">
        {HOMEPAGE_OPTIONS.map(o => {
          const chosen = o.verdict === 'Chosen';
          return (
            <li key={o.ask}>
              <div
                className={`flex h-[240px] flex-col items-center justify-center rounded-lg bg-white px-4 md:h-[280px] ${
                  chosen ? 'ring-4 ring-gray-900' : 'ring-1 ring-gray-300'
                }`}
              >
                <div aria-hidden className="h-4 w-3/5 rounded bg-gray-300" />
                <div aria-hidden className="mt-3 h-4 w-2/5 rounded bg-gray-300" />
                <span
                  className={`mt-8 rounded-lg px-4 py-3 text-center text-lg font-semibold leading-tight ${
                    chosen ? 'bg-gray-900 text-white' : 'border border-gray-400 text-gray-700'
                  }`}
                >
                  {o.ask}
                </span>
              </div>
              <p className="mt-5 text-[28px] font-bold leading-tight text-gray-900 md:text-[32px]">{o.verdict}</p>
              <p className="mt-2 text-lg leading-snug text-gray-700">{o.why}</p>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
