'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FaGithub, FaLinkedin, FaMedium } from 'react-icons/fa';

import HandNote from '@/components/ui/HandNote';

import { WEEKS } from './contributions';

const ARTICLES = [
  ['AI is finally learning to shut up', 'https://medium.com/design-bootcamp/ai-is-finally-learning-to-shut-up-62af1d2c01c8'],
  [
    'AI learned to shut up. It forgot to say what it was doing',
    'https://medium.com/design-bootcamp/ai-learned-to-shut-up-it-forgot-to-say-what-it-was-doing-91df21ad2742',
  ],
  ["AI can't see your design, so it guesses", 'https://medium.com/design-bootcamp/ai-cant-see-your-design-so-it-guesses-c50e3695f01a'],
  ['Who is designing the boundary for AI?', 'https://medium.com/design-bootcamp/who-is-designing-the-boundary-for-ai-3a51b18b5fc7'],
  [
    'The AI you use for design feedback is guessing',
    'https://medium.com/design-bootcamp/the-ai-you-use-for-design-feedback-is-guessing-b4b9cfeaf7ee',
  ],
  ['Most AIUX is just search with extra steps?', 'https://medium.com/design-bootcamp/most-aiux-is-just-search-with-extra-steps-3faaae035ab8'],
] as const;

const SOCIAL = [
  ['GitHub', 'https://github.com/imsaif', FaGithub],
  ['LinkedIn', 'https://www.linkedin.com/in/imsaif/', FaLinkedin],
  ['Medium', 'https://medium.com/@imsaif', FaMedium],
] as const;

const LEVELS = [
  { bg: '#FFFFFF', border: '#DDE1E9', label: 'No activity' },
  { bg: '#DCE1EA', label: 'Light day' },
  { bg: '#A9B3C8', label: 'Moderate day' },
  { bg: '#5D6B8C', label: 'Busy day' },
  { bg: '#162036', label: 'Very busy day' },
];
const level = (n: number) => (n === 0 ? 0 : n <= 3 ? 1 : n <= 8 ? 2 : n <= 19 ? 3 : 4);

const h2 = '!mb-0 title-600 text-[36px] leading-[1.1] tracking-[-0.0425em] text-text-primary sm:text-[48px]';
const link = 'text-[15px] font-medium leading-[1.4] text-text-primary underline underline-offset-4';
const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** The last three homepage sections: Still building, Writing, Get in touch. */
export default function Closing() {
  const [tip, setTip] = useState<string | null>(null);

  return (
    <>
      <section aria-labelledby="h-activity" className="mx-auto w-full max-w-[920px] px-6 pt-24">
        <div className="flex flex-col gap-6 border-t border-border pt-20">
          <div className="flex flex-wrap items-baseline gap-4">
            <h2 id="h-activity" className={h2}>
              Still building
            </h2>
            <HandNote>most days, anyway</HandNote>
          </div>
          <p className="!mb-6 -mt-2 text-base leading-[1.7] text-text-secondary">
            1,700+ contributions on GitHub since June. Hover a day to see it.
          </p>

          {/* Scrolls sideways on phones rather than squeezing 31 weeks into a few pixels each. */}
          <div className="-mx-6 overflow-x-auto px-6">
            <div
              role="img"
              aria-label="GitHub contributions each day since June 2026: more than 1,700 in total"
              className="grid min-w-[600px] gap-1"
              style={{ gridTemplateColumns: `repeat(${WEEKS.length}, minmax(0, 1fr))` }}
              onMouseLeave={() => setTip(null)}
            >
              {WEEKS.map((w, wi) => (
                <div key={wi} className="grid gap-2" style={{ gridTemplateRows: '24px', gridAutoRows: 'auto' }}>
                  <span className="w-0 overflow-visible whitespace-nowrap text-xs font-medium leading-none text-text-tertiary">{w.m}</span>
                  {w.d.map((day, di) => {
                    if (!day) return <i key={di} className="invisible block h-3" />;
                    const [date, n] = day;
                    const lv = LEVELS[level(n)]!;
                    const text = n === 0 ? 'no activity' : `${n} contribution${n === 1 ? '' : 's'}`;
                    return (
                      <i
                        key={di}
                        onMouseEnter={() => setTip(`${date}|${text}`)}
                        onClick={() => setTip(`${date}|${text}`)}
                        className="block h-3 w-full rounded hover:outline hover:outline-2 hover:outline-offset-1 hover:outline-[#162036]"
                        style={{ backgroundColor: lv.bg, border: lv.border ? `1px solid ${lv.border}` : undefined }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-text-tertiary">
            <span aria-live="polite" className="font-semibold text-text-primary">
              {tip ? (
                <>
                  {tip.split('|')[0]}: {tip.split('|')[1]}
                </>
              ) : (
                'Every day since June, by hand or with AI tools'
              )}
            </span>
            <span aria-hidden="true" className="inline-flex items-center gap-1 text-text-secondary">
              Less
              {LEVELS.map(l => (
                <i
                  key={l.label}
                  title={l.label}
                  className="inline-block h-3 w-3 rounded-[3px]"
                  style={{ background: l.bg, border: l.border ? `1px solid ${l.border}` : undefined }}
                />
              ))}
              More
            </span>
          </div>
        </div>
      </section>

      <section aria-label="Writing and contact" className="mx-auto w-full max-w-[920px] px-6 pb-20 pt-24">
        <div className="grid grid-cols-1 gap-16 border-t border-border pt-20 md:grid-cols-2">
          <div id="writing" className="flex scroll-mt-28 flex-col gap-4">
            <div className="flex flex-wrap items-baseline gap-4">
              <h2 className={h2}>Writing</h2>
              <HandNote>when I get bored of building :)</HandNote>
            </div>
            <p className="!mb-0 text-[13px] font-semibold uppercase leading-[1.4] tracking-[0.08em] text-text-tertiary">4,000+ readers</p>
            <p className="!mb-0 text-base leading-[1.6] text-text-secondary">
              Thoughts on AI interfaces and what breaks in them, published in Design Bootcamp.
            </p>
            <ul className="!mb-0 mt-2 flex list-none flex-col gap-3 p-0">
              {ARTICLES.map(([title, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    {...ext}
                    className="text-base leading-[1.5] text-text-primary underline decoration-[var(--border-primary)] underline-offset-4 hover:decoration-current"
                  >
                    {title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <Link href="/writing" className={`mt-2 self-start ${link}`}>
              All writing
            </Link>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-baseline gap-4">
              <h2 className={h2}>Get in touch</h2>
              <HandNote>say hi!</HandNote>
            </div>
            <p className="!mb-0 text-base leading-[1.6] text-text-secondary">Open to senior product design and design engineering roles.</p>
            <ul className="!mb-0 -ml-2.5 mt-3 flex list-none items-center gap-1 p-0">
              {SOCIAL.map(([label, href, Icon]) => (
                <li key={href}>
                  <a
                    href={href}
                    {...ext}
                    aria-label={`${label} (opens in a new tab)`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full text-text-primary transition-colors hover:bg-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-focus)]"
                  >
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </a>
                </li>
              ))}
            </ul>
            <a href="https://www.aiuxdesign.guide/news" {...ext} className={`self-start ${link}`}>
              Join my daily newsletter
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href="mailto:imranrizom@gmail.com"
              className="mt-6 inline-flex min-h-[44px] items-center self-start rounded-full px-[22px] text-[15px] font-medium leading-none text-white no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-focus)] focus-visible:ring-offset-2 md:mt-auto"
              style={{ background: '#162036' }}
            >
              Email me
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
