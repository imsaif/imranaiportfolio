'use client';

import Link from 'next/link';

import HandNote from '@/components/ui/HandNote';

const card =
  'relative overflow-hidden rounded-2xl border border-border bg-white p-6 text-text-secondary shadow-sm md:p-8';
const eyebrow = '!mb-0 text-[13px] font-medium leading-[1.4] text-text-tertiary';
const cta = 'mt-3 inline-block text-[15px] font-semibold leading-[1.4] text-text-primary underline underline-offset-[3px]';

const name = '!mb-0 mt-2 text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-text-primary';
const impact = '!mb-0 mt-3 text-[18px] font-bold leading-[1.4] text-text-primary';
const about = '!mb-0 mt-1 text-[15px] leading-[1.55]';

const VENTURES = [
  {
    href: '/casestudy/servtude',
    eyebrow: 'Servtude · 2011 to 2013',
    title: 'A social network connecting volunteers with NGOs',
    line: '106 members across ten NGO and volunteer groups.',
  },
  {
    href: '/casestudy/blue-angels',
    eyebrow: 'Blue Angels · 2014',
    title: 'Training women as domestic workers for homes nearby',
    line: 'Surveyed about 80 households, then trained women and placed six in homes.',
  },
];

const SPECIALISTS = ['design-empathy', 'information-architect', 'accessibility-specialist', 'design-critic', 'anti-slop-designer'];

/** "Work": three projects in a mixed grid, with the earlier ventures below. */
export default function Work() {
  return (
    <section id="work" aria-labelledby="h-work" className="mx-auto w-full max-w-[920px] px-6 pt-24">
      <div className="flex flex-col gap-6 border-t border-border pt-20">
        <div className="flex flex-wrap items-baseline gap-4">
          <h2 id="h-work" className="!mb-0 title-600 text-[36px] leading-[1.1] tracking-[-0.0425em] text-text-primary sm:text-[48px]">
            Work
          </h2>
          <HandNote>the ones I&apos;m proudest of</HandNote>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:grid-rows-[280px_240px]">
          {/* Cognition and designwithclaude have case studies, so the whole card links. */}
          <Link
            href="/casestudy/cognition"
            className={`${card} block bg-background-grain no-underline transition-shadow hover:shadow-md focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)] md:col-span-2 md:row-start-1 md:pr-[280px]`}
          >
            <p className={eyebrow}>NewGlobe · 2026</p>
            <h3 className={name}>Cognition</h3>
            {/* 222 BayelsaPRIME schools plus 250 JigawaUNITE schools (public reports, 2023 to January 2026).
                Imran confirmed on 31 December 2026 that Cognition covers both programmes. */}
            <p className={impact}>Covers about 470 schools</p>
            <p className={about}>
              Conversational AI for education leaders in Bayelsa and Jigawa, Nigeria. Unveiled in London, May 2026.
            </p>
            <span className={cta}>Read the case study</span>
            {/* The phone peeks up from the card's lower edge: the case study's drawn bezel, scaled down. */}
            <span
              aria-hidden="true"
              className="absolute right-14 top-10 hidden w-[184px] rounded-[26px] bg-gray-900 p-[6px] shadow-[0_2px_6px_rgba(16,24,40,0.10),0_18px_40px_-8px_rgba(16,24,40,0.22)] md:block"
            >
              {/* The case study mockup in its phone layout, drawn at 360 x 800 and scaled to fit (172 / 360). */}
              <span className="relative block overflow-hidden rounded-[20px] bg-white" style={{ aspectRatio: '360 / 800' }}>
                <iframe
                  src="/mockups/cognition/prompt-to-answer-phone/index.html"
                  title="Cognition on a phone, answering a question"
                  tabIndex={-1}
                  loading="lazy"
                  className="pointer-events-none absolute left-0 top-0 border-0"
                  style={{ width: 360, height: 800, transform: 'scale(0.4778)', transformOrigin: '0 0' }}
                />
              </span>
            </span>
          </Link>

          {/* The alignment is forced because globals.css centres every link's content on touch screens. */}
          <Link
            href="/casestudy/designwithclaude"
            className={`${card} flex flex-col !items-stretch !justify-start no-underline transition-shadow hover:shadow-md focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)] md:col-start-3 md:row-span-2 md:row-start-1 md:!px-6`}
          >
            <p className={eyebrow}>Claude plugin · 2025 to now</p>
            <h3 className={name}>Design with Claude</h3>
            <p className={impact}>500+ organisations use it</p>
            <p className={about}>A designer&apos;s judgement, inside Claude.</p>
            <span
              aria-hidden="true"
              className="mt-6 block rounded-xl border border-border bg-background-grain whitespace-nowrap px-4 pb-3.5 pt-4 font-mono text-[13px] leading-[1.9]"
              style={{ color: '#7A869E' }}
            >
              <span className="block text-text-primary">&gt; /design-with-claude</span>
              <span className="mt-3 block">
                {SPECIALISTS.map(s => (
                  <span key={s} className="block">
                    {s}
                  </span>
                ))}
              </span>
              <span className="mt-3 block" style={{ color: '#A9B3C8' }}>
                + more specialists
              </span>
            </span>
            <span className={`${cta} self-start`}>Read the case study</span>
          </Link>

          {/* Optum Bank: no case study yet, so no link. */}
          <div className={`${card} flex flex-col md:col-span-2 md:row-start-2`}>
            <p className={eyebrow}>Optum Bank · healthcare payments</p>
            <h3 className={name}>HSA reimbursement redesign</h3>
            <p className="!mb-0 mt-3 text-[15px] leading-[1.55]">A healthcare payments product used by patients and employers</p>
          </div>
        </div>

        {/* Earlier ventures: smaller and quieter than the grid. */}
        <div className="mt-10">
          <h3 className="!mb-0 text-[17px] font-semibold leading-[1.4] text-text-primary">Earlier: ventures with NGOs</h3>
          <p className="!mb-0 mt-1 text-[15px] leading-[1.5] text-text-tertiary">
            Long before Cognition, I built two ventures with SAFA, an NGO in Hyderabad.
          </p>
          <ul className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
            {VENTURES.map(v => (
              <li key={v.href}>
                <Link
                  href={v.href}
                  className={`${card} block h-full !shadow-none no-underline transition-colors hover:border-text-tertiary focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring-focus)] md:!p-6`}
                >
                  <p className={eyebrow}>{v.eyebrow}</p>
                  <p className="!mb-0 mt-2 text-[20px] font-bold leading-[1.3] tracking-[-0.01em] text-text-primary">{v.title}</p>
                  <p className="!mb-0 mt-2 text-[15px] leading-[1.5]">{v.line}</p>
                  <span className={cta}>Read the case study</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
