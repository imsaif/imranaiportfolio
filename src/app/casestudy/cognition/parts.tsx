'use client';

import { ReactNode, useEffect, useState } from 'react';

/**
 * Pieces for the decision-led Cognition page. Shared helpers used by the aiux case study
 * stay in `sections.tsx`; everything here belongs to this page only.
 */

export const TEXT = 'mx-auto w-full max-w-[880px] px-6';
export const WIDE = 'mx-auto w-full max-w-[1200px] px-6';
export const BODY = 'text-[18px] leading-[1.6] text-[#334155] md:text-[19px]';
export const CAP = 'mt-3 text-[15px] leading-[1.5] text-[#5b6475]';
export const TAG = 'mb-2 text-[14px] font-semibold text-text-primary';

export function H2({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <h2
      className={`mb-5 text-[32px] font-bold leading-[1.12] tracking-[-0.01em] md:text-[44px] ${light ? 'text-white' : 'text-text-primary'}`}
    >
      {children}
    </h2>
  );
}

/** A quiet link to the matching pattern on aiuxdesign.guide, set after a caption. */
export function PatternLink({ name, slug }: { name: string; slug: string }) {
  return (
    <>
      {' '}
      <a
        href={`https://www.aiuxdesign.guide/patterns/${slug}`}
        target="_blank"
        rel="noopener noreferrer"
        className="whitespace-nowrap text-[0.9em] text-[#5b6475] underline decoration-[#cfd5de] underline-offset-[3px] transition-colors hover:text-text-primary hover:decoration-[#5b6475]"
      >
        Pattern: {name}&nbsp;&#8599;
      </a>
    </>
  );
}

/** A browser-like frame so screens hold their edge on white and grey. */
export function Screen({
  children,
  bar = true,
  className = '',
}: {
  children: ReactNode;
  bar?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-[#c8cfd9] bg-white shadow-[0_1px_2px_rgba(22,32,54,.06),0_18px_40px_-14px_rgba(22,32,54,.22)] ${className}`}
    >
      {bar ? (
        <div className="flex h-[30px] items-center gap-1.5 border-b border-[#dde2e9] bg-[#eef1f5] px-3" aria-hidden>
          <i className="block h-[9px] w-[9px] rounded-full bg-[#c3cad4]" />
          <i className="block h-[9px] w-[9px] rounded-full bg-[#c3cad4]" />
          <i className="block h-[9px] w-[9px] rounded-full bg-[#c3cad4]" />
        </div>
      ) : null}
      {children}
    </div>
  );
}

/** The person's question: navy, right-aligned. */
export function Ask({ children, size = 'sm' }: { children: ReactNode; size?: 'sm' | 'md' }) {
  return (
    <div className="flex justify-end">
      <p
        className={`max-w-[80%] rounded-[14px_14px_4px_14px] bg-[#162036] leading-[1.45] text-white ${size === 'md' ? 'px-4 py-2.5 text-[16px]' : 'px-3.5 py-2 text-[14px]'}`}
      >
        {children}
      </p>
    </div>
  );
}

/** Cognition's reply, labelled so it never reads as the question. */
export function Reply({ children }: { children: ReactNode }) {
  return (
    <div className="mt-[18px]">
      <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#5b6475]">
        <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-[#162036]" />
        Cognition
      </p>
      <div className="mt-1.5 text-[15px] leading-[1.55] text-[#1e293b]">{children}</div>
    </div>
  );
}

function Mic({ className = '' }: { className?: string }) {
  return (
    <svg width="14" height="18" viewBox="0 0 18 22" aria-hidden className={className}>
      <rect x="5" y="1" width="8" height="13" rx="4" fill="currentColor" />
      <path d="M2 10a7 7 0 0014 0M9 17v4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Send({ on = false }: { on?: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex h-[30px] w-[30px] items-center justify-center rounded-full text-[14px] text-white ${on ? 'bg-[#162036]' : 'bg-[#b8bec8]'}`}
    >
      &uarr;
    </span>
  );
}

/**
 * Before and after for the effort control. The after pane plays a short loop: the pointer
 * rests on Lite, then Pro, and each explains itself. Reduced motion shows both tooltips' words
 * as plain captions instead.
 */
export function ModesCompare() {
  const composer = (control: ReactNode) => (
    <div className="w-full rounded-[18px] border border-[#cfd5de] bg-white px-4 pb-3.5 pt-4">
      <p className="text-[16px] text-[#5b6475]">Ask about your programme</p>
      <div className="mt-[18px] flex items-center gap-3">
        <span
          aria-hidden
          className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#b8bec8] text-[18px] text-white"
        >
          &uarr;
        </span>
        <Mic className="h-[22px] w-[18px] flex-none text-[#334155]" />
        {control}
      </div>
    </div>
  );
  const seg = (items: string[], on: number) => (
    <div className="ml-auto flex rounded-full border border-[#d8dde4] p-[3px]">
      {items.map((t, i) => (
        <span
          key={t}
          className={`rounded-full px-3 py-[7px] text-[14px] font-semibold text-[#334155] sm:px-4 sm:text-[15px] ${i === on ? 'bg-[#eceff3]' : ''}`}
        >
          {t}
        </span>
      ))}
    </div>
  );
  return (
    <figure className={`${WIDE} mt-12 grid gap-10 md:grid-cols-2 md:gap-8`}>
      <div className="flex flex-col">
        <p className={TAG}>Before: three effort levels</p>
        <Screen className="flex flex-1 flex-col">
          <div className="flex min-h-[220px] flex-1 items-end px-4 pb-8 sm:px-7">
            {composer(
              <>
                <span className="ml-auto hidden text-[13px] text-[#5b6475] sm:inline">Effort</span>
                <div className="ml-auto sm:ml-2">{seg(['Low', 'Medium', 'High'], 1)}</div>
              </>
            )}
          </div>
        </Screen>
        <p className={CAP}>Low, Medium, High: a setting nobody could judge.</p>
      </div>
      <div className="flex flex-col">
        <p className={TAG}>After: Lite and Pro</p>
        <Screen className="flex flex-1 flex-col">
          <div className="cog-modes relative flex min-h-[220px] flex-1 items-end px-4 pb-8 sm:px-7">
            {composer(seg(['\u26A1 Lite', '\u25CE Pro'], 0))}
            <div aria-hidden className="cog-tip cog-tip-l">
              Quick answers and short summaries. Best for everyday questions.
            </div>
            <div aria-hidden className="cog-tip cog-tip-p">
              Deeper analysis and longer responses. Best for briefs, reports and complex questions.
            </div>
            <svg aria-hidden className="cog-cur" viewBox="0 0 24 24">
              <path
                d="M4 2l15 9-6.5 1.6L9.5 19z"
                fill="#162036"
                stroke="#fff"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </Screen>
        <p className={CAP}>
          Each mode explains itself only when you point at it. Lite: quick answers for everyday questions. Pro: deeper
          analysis for briefs and reports.
          <PatternLink name="Trust Calibration" slug="trust-calibration" />
        </p>
      </div>
      <style>{`
        .cog-tip{position:absolute;bottom:112px;max-width:calc(100% - 2rem);width:290px;border-radius:8px;background:#162036;color:#fff;font-size:14px;line-height:1.45;padding:10px 14px;opacity:0;pointer-events:none}
        .cog-tip-l{right:120px;animation:cogTipL 9s infinite}
        .cog-tip-p{right:28px;animation:cogTipP 9s infinite}
        .cog-cur{position:absolute;width:26px;height:26px;right:40px;bottom:12px;animation:cogCur 9s infinite cubic-bezier(.45,0,.2,1)}
        @media (max-width:640px){.cog-tip-l{right:16px}.cog-tip-p{right:16px}}
        @keyframes cogCur{0%,10%{transform:translate(0,0)}25%,48%{transform:translate(-118px,-44px)}60%,85%{transform:translate(-36px,-44px)}100%{transform:translate(0,0)}}
        @keyframes cogTipL{0%,26%{opacity:0}29%,47%{opacity:1}50%,100%{opacity:0}}
        @keyframes cogTipP{0%,61%{opacity:0}64%,84%{opacity:1}87%,100%{opacity:0}}
        @media (prefers-reduced-motion:reduce){.cog-cur,.cog-tip{display:none}}
      `}</style>
    </figure>
  );
}

/** One failure state: the question, then what Cognition says. */
export function ReplyCard({ title, ask, children }: { title: string; ask: string; children: ReactNode }) {
  return (
    <div className="flex flex-col">
      <p className={TAG}>{title}</p>
      <Screen bar={false} className="flex-1 px-[26px] py-6">
        <Ask>{ask}</Ask>
        <Reply>{children}</Reply>
      </Screen>
    </div>
  );
}

const WAVE = [6, 12, 18, 10, 16, 8, 14, 20, 9, 13, 6, 11, 17, 7];

function VoiceBox({ children, send = false, micOn = false }: { children: ReactNode; send?: boolean; micOn?: boolean }) {
  return (
    <Screen bar={false} className="flex h-[178px] items-end px-3.5 py-[18px]">
      <div className="w-full rounded-[14px] border border-[#cfd5de] p-3">
        <div className="min-h-[42px] text-[14px] leading-[1.45]">{children}</div>
        <div className="mt-2.5 flex items-center gap-2">
          <Send on={send} />
          <span
            aria-hidden
            className={`flex h-[30px] w-[30px] items-center justify-center rounded-full ${micOn ? 'bg-[#162036] text-white' : 'text-[#334155]'}`}
          >
            <Mic />
          </span>
        </div>
      </div>
    </Screen>
  );
}

/** The phone layout of the live demo, for small screens where the desktop one is too small to read.
 *  Drawn at 360 x 800 and scaled to 300px wide. */
export function PhoneDemo() {
  return (
    <figure className="mx-auto w-[312px]">
      <div className="overflow-hidden rounded-[30px] border-[6px] border-[#162036] bg-white">
        <div className="relative w-[300px]" style={{ aspectRatio: '360 / 800' }}>
          <iframe
            src="/mockups/cognition/prompt-to-answer-phone/index.html"
            title="Cognition on a phone, answering a question"
            loading="lazy"
            className="absolute left-0 top-0 border-0"
            style={{ width: 360, height: 800, transform: 'scale(0.8333)', transformOrigin: '0 0' }}
          />
        </div>
      </div>
      <figcaption className={`${CAP} text-center`}>A question answered in Lite, in the phone layout.</figcaption>
    </figure>
  );
}

/** The voice change in four frames: what was heard lands in the box to be checked before sending. */
export function VoiceStrip() {
  const steps: { label: string; box: ReactNode }[] = [
    {
      label: 'Tap the mic',
      box: (
        <VoiceBox micOn>
          <span className="text-[#5b6475]">Ask about your programme</span>
        </VoiceBox>
      ),
    },
    {
      label: 'It listens',
      box: (
        <VoiceBox micOn>
          <span className="inline-flex h-5 items-center gap-[3px]" aria-hidden>
            {WAVE.map((h, i) => (
              <i key={i} className="block w-[3px] rounded-sm bg-[#162036]" style={{ height: h }} />
            ))}
          </span>
          <span className="ml-2 text-[#5b6475]">Listening&hellip;</span>
        </VoiceBox>
      ),
    },
    {
      label: 'The words land in the box',
      box: (
        <VoiceBox>
          Which ten schools in <mark className="rounded-[3px] bg-[#fde9c8] px-0.5 text-inherit">Yanagowa</mark> have the
          lowest lesson completion?
        </VoiceBox>
      ),
    },
    {
      label: 'Fix a word, then send',
      box: (
        <VoiceBox send>
          Which ten schools in <span className="border-b-2 border-[#162036]">Yenagoa</span> have the lowest lesson
          completion?
        </VoiceBox>
      ),
    },
  ];
  return (
    <figure className={`${WIDE} mt-24 md:mt-[104px]`}>
      <h3 className="mb-6 max-w-[880px] text-[22px] font-bold leading-[1.25] text-text-primary md:text-[26px]">
        A misheard question gets a confident answer about the wrong district.
      </h3>
      <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Voice input, step by step">
        {steps.map((s, i) => (
          <li key={s.label}>
            <p className={TAG}>
              <span className="mr-1.5 text-[#5b6475]">{i + 1}</span>
              {s.label}
            </p>
            {s.box}
          </li>
        ))}
      </ol>
      <figcaption className={`${BODY} mt-7 max-w-[880px] !text-[18px]`}>
        Voice first sent whatever it heard straight away. I asked for the words to land in the box instead, so an
        education leader can check what it heard and fix it before sending. It changed in the same sprint.
        <PatternLink name="Human-in-the-Loop" slug="human-in-the-loop" />
      </figcaption>
    </figure>
  );
}

/** Two calls made inside the build, each a small before and after drawn in code. */
export function BuildCalls() {
  const pane = (label: string, body: ReactNode) => (
    <div>
      <p className="mb-2 text-[13px] text-[#5b6475]">{label}</p>
      {body}
    </div>
  );
  const composer = (dark: boolean) => (
    <div
      aria-hidden
      className={`flex h-[112px] items-end rounded-xl border p-3 ${dark ? 'border-[#1f3a8a] bg-[#14286b]' : 'border-[#dde2e9] bg-white'}`}
    >
      <div
        className={`w-full rounded-[10px] border px-3 py-2.5 text-[13px] ${dark ? 'border-[#3b56a8] text-[#9fb0dd]' : 'border-[#cfd5de] text-[#5b6475]'}`}
      >
        Ask about your programme
      </div>
    </div>
  );
  const theme = (words: boolean) => (
    <div aria-hidden className="flex h-[112px] items-center rounded-xl border border-[#dde2e9] bg-[#f7f8fa] px-4">
      {words ? (
        <div className="flex items-center gap-3 text-[13px] font-semibold text-text-primary">
          <span className="hidden sm:inline">THEME</span>
          <span className="flex overflow-hidden rounded-md border border-[#162036] text-[13px] font-medium">
            <span className="bg-[#162036] px-2.5 py-1 text-white">Light</span>
            <span className="px-2.5 py-1">Dark</span>
          </span>
        </div>
      ) : (
        <div className="flex w-full items-center justify-between text-[13px] text-text-primary">
          <span>John Smith</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#162036" strokeWidth="1.8">
            <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </div>
  );
  const calls: { title: string; text: string; before: ReactNode; after: ReactNode }[] = [
    {
      title: 'White as the main theme',
      text: 'Engineering started dark-first, in brand colours. I argued it would fail contrast, and white became primary.',
      before: composer(true),
      after: composer(false),
    },
    {
      title: 'A theme switch in words',
      text: 'Testing replaced the sun-and-moon icon with the words Light and Dark.',
      before: theme(false),
      after: theme(true),
    },
  ];
  return (
    <div className={`${WIDE} mt-16 grid gap-10 md:grid-cols-2 md:gap-8`}>
      {calls.map(c => (
        <div key={c.title} className="rounded-2xl border border-[#e2e5ea] p-6">
          <h4 className="text-[18px] font-semibold text-text-primary">{c.title}</h4>
          <p className="mt-2 text-[16px] leading-[1.55] text-[#334155]">{c.text}</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {pane('Before', c.before)}
            {pane('After', c.after)}
          </div>
        </div>
      ))}
    </div>
  );
}

/** The weekly testing loop. */
export function TestingLoop() {
  const steps = [
    ['Ask', 'Real questions from leaders, in their own words.'],
    ['Check', 'Each answer compared with the same figure in Spotlight.'],
    ['Log', 'A shared sheet: what went wrong, what went well.'],
    ['Ticket', 'Each week, what we found became sprint tickets.'],
    ['Ship', 'The sprint ships the fixes, then testers ask again.'],
  ];
  return (
    <ol className={`${WIDE} mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4`}>
      {steps.map(([t, d], i) => (
        <li key={t} className="relative border-t-2 border-[#162036] pt-3.5">
          <p className="text-[13px] text-[#5b6475]">{i + 1}</p>
          <p className="mt-1 text-[17px] font-semibold text-text-primary">{t}</p>
          <p className="mt-1.5 text-[15px] leading-[1.5] text-[#5b6475]">{d}</p>
          {i < steps.length - 1 ? (
            <span aria-hidden className="absolute -right-3 top-8 hidden text-[18px] text-[#b6bdc8] lg:block">
              &rarr;
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export function Findings({ rows }: { rows: [string, string, string][] }) {
  return (
    <div className={`${TEXT} mt-[72px]`}>
      <h3 className="mb-2 text-[20px] font-bold text-text-primary">What it found</h3>
      <dl className="border-b border-[#e3e7ed]">
        {rows.map(([t, hit, changed]) => (
          <div key={t} className="grid gap-3 border-t border-[#e3e7ed] py-[22px] md:grid-cols-[200px_1fr_1fr] md:gap-6">
            <dt className="text-[17px] font-semibold text-text-primary">{t}</dt>
            <dd>
              <p className="text-[13px] text-[#5b6475]">What testers hit</p>
              <p className="mt-1 text-[16px] leading-[1.55] text-[#1e293b]">{hit}</p>
            </dd>
            <dd>
              <p className="text-[13px] text-[#5b6475]">What changed</p>
              <p className="mt-1 text-[16px] leading-[1.55] text-[#1e293b]">{changed}</p>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const RAIL: [string, string][] = [
  ['problem', 'The problem'],
  ['d1', 'Two modes'],
  ['change', 'Changing course'],
  ['d2', 'Being wrong'],
  ['d3', 'Testing'],
  ['made', 'How it was made'],
  ['close', 'Unveiled'],
];

/**
 * Section rail: short dashes pinned in the left margin, labels on hover or focus. Only on screens
 * 1360px and wider, where the margin beside the 1200px figures can hold it; below that the
 * "Inside" line under the title does the job. The Design with Claude page passes its own `items`.
 */
export function Rail({ items = RAIL }: { items?: [string, string][] }) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const pick = () => {
      const line = window.innerHeight * 0.35;
      let current = '';
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id;
      setActive(current);
    };
    pick();
    window.addEventListener('scroll', pick, { passive: true });
    window.addEventListener('resize', pick);
    return () => {
      window.removeEventListener('scroll', pick);
      window.removeEventListener('resize', pick);
    };
  }, [items]);
  const onNavy = active === 'close';
  return (
    <nav
      aria-label="Sections"
      className="cog-rail group fixed left-6 top-1/2 z-30 hidden min-w-[56px] -translate-y-1/2 flex-col gap-1 rounded-xl px-4 py-3.5 group-hover:min-w-[240px] hover:min-w-[240px] focus-within:min-w-[240px] transition-[background,box-shadow] duration-200 ease-out focus-within:bg-white focus-within:shadow-[0_1px_2px_rgba(22,32,54,.06),0_12px_32px_-8px_rgba(22,32,54,.22)] hover:bg-white hover:shadow-[0_1px_2px_rgba(22,32,54,.06),0_12px_32px_-8px_rgba(22,32,54,.22)] min-[1360px]:flex"
    >
      {items.map(([id, label]) => {
        const on = id === active;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={label}
            aria-current={on ? 'true' : undefined}
            className="flex h-[34px] items-center gap-4 whitespace-nowrap pr-2 text-[16px] text-[#5b6475] hover:text-text-primary focus-visible:text-text-primary"
          >
            <span aria-hidden className="block w-8 flex-none">
              <i
                className={`block h-0.5 rounded-sm transition-[width,background-color] duration-200 ease-out group-hover:bg-[#c3cad4] ${
                  on
                    ? `w-8 ${onNavy ? 'bg-white' : 'bg-[#162036]'} group-hover:!bg-[#162036]`
                    : `w-4 ${onNavy ? 'bg-white/50' : 'bg-[#c3cad4]'}`
                }`}
              />
            </span>
            <span
              className={`hidden group-focus-within:inline group-hover:inline ${on ? 'font-semibold text-text-primary' : ''}`}
            >
              {label}
            </span>
          </a>
        );
      })}
      <style>{`@media (prefers-reduced-motion:reduce){.cog-rail,.cog-rail *{transition:none!important}}`}</style>
    </nav>
  );
}
