'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ReactNode } from 'react';

import { Figure, Pull, Section } from '../cognition/sections';
import HistoryBrowser from './HistoryBrowser';
import CaseStudyFooter from '@/components/case-studies/CaseStudyFooter';
import ScrollToTopButton from '@/components/ui/ScrollToTopButton';

const META: { label: string; value: string }[] = [
  { label: 'Role', value: 'Designed, built and run by me' },
  { label: 'Since', value: 'April 2025' },
  { label: 'Made of', value: '38 patterns, 12 courses, daily news' },
  { label: 'Status', value: 'Live, and still changing' },
];

/** From Imran's own account of the homepage decision. */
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

/** Course pages among the 12 most visited, from Clarity exports: 8 Apr to 7 May, and 22 Nov to 21 Dec 2026. */
const TOP_PAGES: [string, number][] = [
  ['Spring 2026', 1],
  ['December 2026', 6],
];

/** Dates are when each one was added to the aiux code. Newsletter counts read 21 December 2026. */
const HELPERS = [
  {
    name: 'Newsletter agent',
    since: 'Dec 2025',
    does: 'Reads the news and writes a draft every day. I review it before it goes out. So far 344 published, and 31 I rejected.',
  },
  {
    name: 'Newsletter watchdog',
    since: 'Apr 2026',
    does: 'An automatic check. If the day has no draft, it starts one again and emails me.',
  },
  {
    name: 'Speed monitor',
    since: 'Jun 2026',
    does: 'An automatic check. It emails me when pages get slow for real visitors.',
  },
  {
    name: 'QA agent',
    since: 'Sep 2026',
    does: 'Works out which pages a change could break, visits them, and reports back. It also checks the whole site weekly.',
  },
];

/** The October 2026 audit study: 41 screenshots, 116 findings, then 19 screenshots it had not seen. */
const EVAL_STEPS = [
  {
    step: 'I reviewed 41 audits by hand',
    found: 'One question each: would I be happy if a real person got this? On my first pass, 29 passed and 12 failed.',
  },
  {
    step: 'Claude reviewed the same 41',
    found:
      'It couldn\u2019t see my answers. We disagreed on 13, and I made the final call. That left 23 passes and 18 fails.',
  },
  {
    step: 'I checked every finding',
    found: 'Of 116 findings, 94 were guesses, including many in audits I had passed.',
  },
  {
    step: 'I fixed the cause',
    found:
      'The instructions let the tool report things it couldn\u2019t see. Now those become questions for the designer to check.',
  },
  {
    step: 'I tried 19 new screens',
    found: 'Guesses barely fell there, so this is still open.',
  },
];

const BOOTCAMP = 'https://medium.com/design-bootcamp/';

/** Claps and comments are the readings already saved in src/data/projects.ts. */
const ARTICLES = [
  {
    title: 'AI is finally learning to shut up',
    href: `${BOOTCAMP}ai-is-finally-learning-to-shut-up-62af1d2c01c8`,
    claps: 276,
    comments: 9,
  },
  {
    title: 'AI learned to shut up. It forgot to say what it was doing',
    href: `${BOOTCAMP}ai-learned-to-shut-up-it-forgot-to-say-what-it-was-doing-91df21ad2742`,
    claps: 275,
    comments: 8,
  },
  {
    title: 'Most AIUX is just search with extra steps?',
    href: `${BOOTCAMP}most-aiux-is-just-search-with-extra-steps-3faaae035ab8`,
    claps: 215,
    comments: 2,
  },
];

const LINK =
  'font-medium text-gray-900 underline decoration-gray-400 underline-offset-4 hover:decoration-gray-900 ' +
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900';

function Outbound({ href, className = LINK, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span aria-hidden className="ml-1.5">
        &#8599;
      </span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Average Google search visits a day, from the 16-month Search Console export of 21 December 2026. */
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

/**
 * aiuxdesign.guide, my own product, told as five changes of direction.
 * Search figures come from saved Search Console exports; site figures were read
 * on 19 December 2026. They are dated readings, not running totals.
 */
export default function AiexCaseStudy() {
  return (
    <main className="bg-white pb-8 pt-28 md:pt-32">
      <header className="mx-auto w-full max-w-[820px] px-6">
        <p className="text-base text-gray-600">aiuxdesign.guide</p>
        <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-gray-900 md:text-[56px]">
          What do designers need to design AI well?
        </h1>
        <p className="mt-6 text-xl leading-relaxed text-gray-700">
          I started with a folder of screenshots. Today it is a free site for designers, used by about 3,000 people
          every month. My answer to that question changed along the way, and people&rsquo;s behaviour changed it.
        </p>
        <Outbound
          href="https://www.aiuxdesign.guide"
          className="mt-8 inline-flex min-h-[52px] items-center rounded-lg bg-gray-900 px-6 text-lg font-medium text-white transition-colors hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
        >
          See it live at aiuxdesign.guide
        </Outbound>
        <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-gray-200 pt-8 sm:grid-cols-4">
          {META.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-sm text-gray-600">{label}</dt>
              <dd className="mt-1 text-[15px] font-medium text-gray-900">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <HistoryBrowser />

      <Section index="01" title="I thought they needed examples">
        <p>
          I was working on AI products at NewGlobe, and I wanted to know how other people were solving the same
          problems. So I saved screenshots of good design and bad design. Figma templates and Dribbble shots show you
          what an AI product <em>looks</em> like. None of them show you how it behaves when the model is uncertain, or
          wrong, or slow.
        </p>
        <p>
          My screenshots went into a folder called aiuxdesignpatterns, all from real shipped products. Eventually it
          seemed worth putting somewhere other than my own machine.
        </p>
      </Section>
      <Pull>The reference I wanted didn&rsquo;t exist, so the first version of this was just me keeping notes.</Pull>

      <Section index="02" title="Then I thought they needed to try it">
        <p>
          Looking at the Human-in-the-Loop page, I realised a screenshot still wasn&rsquo;t enough. You cannot tell from
          a static image what happens when a reviewer disagrees with the model. So I built a small working version and
          put it under the screenshots, for my own reference.
        </p>
        <p>
          A working example answers the question a screenshot leaves open. Every pattern got one, along with an honest
          account of when the pattern is the wrong choice.
        </p>
      </Section>
      <Figure
        src="/images/casestudy/aiex/micro-app.jpg"
        alt="The Human-in-the-Loop pattern page with a working content moderation queue"
        caption="Flag something, approve it, or overrule the AI. The working version sits under the real examples."
        width={1145}
        height={1064}
      />

      <Section index="03" title="They asked for something else">
        <p>
          I ran a survey asking what would make the site more useful. Over 60% wanted something that closed the gap
          between design and engineering, not more patterns. So I wrote courses. There are twelve now.
        </p>
        <p>
          They became the reason most people find the site. Over the last six months, search visits to courses doubled
          while patterns stayed flat.
        </p>
        <div className="grid gap-10 pt-2 sm:grid-cols-2">
          {CLICKS.map(c => (
            <div key={c.name}>
              <h3 className="text-[19px] font-semibold text-gray-900">{c.name}</h3>
              {c.rows.map(([label, n], i) => (
                <div key={label} className="mt-4">
                  <div className="flex justify-between text-base text-gray-700">
                    <span>{label}</span>
                    <span className="tabular-nums">{n.toLocaleString('en-US')} visits from search</span>
                  </div>
                  <div
                    className={`mt-1.5 h-4 rounded ${i ? 'bg-gray-900' : 'bg-gray-400'}`}
                    style={{ width: `${(n / 1200) * 100}%` }}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
        <p>
          One likely reason is that Google now answers &ldquo;what is&rdquo; searches on its own page. It can define a
          pattern for you. It can&rsquo;t take you through a course.
        </p>
        <p>
          Courses have their own problem. Most people finish one or two lessons and leave. Of 45 people who finished at
          least one lesson of the evals course, 3 finished all five.
        </p>
        <p>
          I saw that people needed to learn from the basics. So I started building courses for designers who are just
          getting started.
        </p>
      </Section>
      <Figure
        src="/images/casestudy/aiex/courses-dec-2026.jpg"
        alt="The courses page asking What do you want to learn about AI UX, with questions to choose from"
        caption="The courses page now starts from the question someone arrives with."
        width={1920}
        height={1200}
      />

      <Section index="04" title="I thought they needed a tool">
        <p>
          If 38 patterns describe what good looks like, could one system read <em>any</em> interface against all of them
          and say something useful? The audit tool is where I went to find out. Upload a screenshot and it lists what
          could be better. In May 2026 I made it the front door.
        </p>
        <p>
          Few people came looking for it. In the six months to September 2026 it got 12 visits from search. One course
          page got 205.
        </p>
        <div className="grid gap-8 border-t border-gray-200 pt-8 sm:grid-cols-2">
          <div>
            <h3 className="text-[20px] font-semibold text-gray-900">The user was me</h3>
            <p className="mt-2 text-[17px] leading-relaxed md:text-[18px]">
              In one fortnight the audit looked broken for most people. Before building fixes, I grouped the visits. Six
              of the seven were my own testing. My test visits are now marked, so they stay out of the numbers.
            </p>
          </div>
          <div>
            <h3 className="text-[20px] font-semibold text-gray-900">The tool was guessing</h3>
            <p className="mt-2 text-[17px] leading-relaxed md:text-[18px]">
              It listed problems that a screenshot can&rsquo;t show, like what happens when you hover. So I tested the
              audit the way I would test a design.
            </p>
          </div>
        </div>
        <h3 className="!mb-0 pt-4 text-[20px] font-semibold text-gray-900">How I tested it</h3>
        <ol className="divide-y divide-gray-200 border-y border-gray-200">
          {EVAL_STEPS.map(e => (
            <li key={e.step} className="grid gap-1 py-4 sm:grid-cols-[2fr_3fr] sm:gap-6">
              <span className="text-[18px] font-semibold text-gray-900">{e.step}</span>
              <span className="text-[17px] leading-relaxed text-gray-700">{e.found}</span>
            </li>
          ))}
        </ol>
        <h3 className="!mb-0 pt-4 text-[20px] font-semibold text-gray-900">The same guess, before and after</h3>
        <div className="grid items-start gap-8 sm:grid-cols-2">
          <figure>
            <Image
              src="/images/casestudy/aiex/perplexity-answer.png"
              alt="A Perplexity answer about the Beatles with small numbered citations after each paragraph"
              width={400}
              height={305}
              className="w-full rounded-lg border border-gray-300"
            />
            <figcaption className="mt-2 text-base text-gray-600">The screenshot I gave the audit</figcaption>
          </figure>
          <div className="space-y-6">
            <div>
              <p className="!mb-0 text-base text-gray-600">Before, listed as a problem</p>
              <p className="!mb-0 mt-1 text-[18px] leading-relaxed text-gray-900">
                &ldquo;there is no hover tooltip showing the source title/snippet inline&rdquo;
              </p>
            </div>
            <div className="border-t border-gray-300 pt-6">
              <p className="!mb-0 text-base text-gray-600">After, asked as a question</p>
              <p className="!mb-0 mt-1 text-[18px] font-medium leading-relaxed text-gray-900">
                &ldquo;Do the inline citation superscripts reveal a source preview card or tooltip on hover on
                desktop?&rdquo;
              </p>
            </div>
          </div>
        </div>
        <p>
          A still picture can&rsquo;t show what happens on hover, so now it asks. I wrote about this in{' '}
          <Outbound href={`${BOOTCAMP}ai-cant-see-your-design-so-it-guesses-c50e3695f01a`}>
            AI can&rsquo;t see your design, so it guesses
          </Outbound>{' '}
          and{' '}
          <Outbound href={`${BOOTCAMP}the-ai-you-use-for-design-feedback-is-guessing-b4b9cfeaf7ee`}>
            The AI you use for design feedback is guessing
          </Outbound>
          .
        </p>
        <h3 className="!mb-0 pt-4 text-[20px] font-semibold text-gray-900">
          I built a prompts page too, then took it out
        </h3>
        <p>
          In November 2025 I added a page of prompts to copy into Figma. People never came looking for prompts, and the
          data said the same: its pages have had 19 visits from search, out of about 3,800 for the whole site. By
          February 2026 I had taken it off the menu. The page is still there for search engines to find.
        </p>
      </Section>

      <Section index="05" title="Then I found they needed a bridge">
        <p>
          The data said people weren&rsquo;t interested in a new tool. User feedback said what they needed was a
          resource: a bridge between the AI tool they already use and their goal of designing.
        </p>
        <p>
          The homepage was asking people to start an audit. One user told me they would upload a screen, get some
          feedback and never come back. They didn&rsquo;t see any continuous value.
        </p>
        <p>
          So I asked people to download all the patterns and add them to their AI tool. Then a user told me I was making
          it complicated: simply say these are skills, because that&rsquo;s what they are. It is the same action, said
          in a simpler way.
        </p>
        <h3 className="!mb-0 pt-4 text-[20px] font-semibold text-gray-900">What the homepage could ask people to do</h3>
        <ul className="divide-y divide-gray-200 border-y border-gray-200">
          {HOMEPAGE_OPTIONS.map(o => (
            <li key={o.ask} className="grid gap-1 py-4 sm:grid-cols-[2fr_1fr_3fr] sm:gap-6">
              <span className="text-[18px] font-semibold text-gray-900">{o.ask}</span>
              <span className={`text-[17px] text-gray-900 ${o.verdict === 'Chosen' ? 'font-bold' : ''}`}>
                {o.verdict}
              </span>
              <span className="text-[17px] leading-relaxed text-gray-700">{o.why}</span>
            </li>
          ))}
        </ul>
        <p>Skills have led the homepage since 3 December 2026.</p>
        <p>
          It is a promising start. In the first 18 days, 23 people downloaded skills, up from 8 in the 18 days before. I
          also stopped asking for an email that day, so both changes played a part.
        </p>
      </Section>
      <Figure
        src="/images/casestudy/aiex/home-dec-2026.jpg"
        alt="The aiuxdesign.guide homepage in December 2026: AIUX skills for your AI tool"
        caption="The homepage in December 2026."
        width={1920}
        height={1200}
      />

      <Section index="06" title="I kept finding bugs, so I built agents to catch them">
        <p>
          One person can&rsquo;t check every page after every change. So these run without me, and I make the calls.
        </p>
        <ul className="divide-y divide-gray-200 border-y border-gray-200">
          {HELPERS.map(h => (
            <li key={h.name} className="grid gap-1 py-4 sm:grid-cols-[2fr_1fr_3fr] sm:gap-6">
              <span className="text-[18px] font-semibold text-gray-900">{h.name}</span>
              <span className="text-[17px] text-gray-700">{h.since}</span>
              <span className="text-[17px] leading-relaxed text-gray-700">{h.does}</span>
            </li>
          ))}
        </ul>
        <p>
          In its first weekly check, the QA agent warned that a poll page could show a newsletter I hadn&rsquo;t sent
          yet. I fixed it the next day.
        </p>
        <p>
          The agents need checking too. Some weekly checks have stopped before finishing. When that happens, I get a
          report saying so.
        </p>
      </Section>

      <Section index="07" title="It found its audience. Next is testing if people are willing to pay.">
        <h3 className="!mb-0 pt-4 text-[20px] font-semibold text-gray-900">1. More people find it</h3>
        <p>Search visits grew from less than one a day to about twenty.</p>
        <div
          role="img"
          aria-label="Average visits a day from Google search, rising from 0.6 in November 2025 to 11.0 in July 2026, 19.4 in November and 22.6 in December so far."
          className="pt-2"
        >
          <div className="flex h-[220px] items-end gap-1 border-b border-gray-400 md:gap-2">
            {SEARCH.map(([m, v], i) => (
              <div key={`${m}-${i}`} className="flex h-full min-w-0 flex-1 flex-col justify-end text-center">
                <span className="text-[11px] tabular-nums text-gray-700 sm:text-sm">
                  <span className="sm:hidden">{v < 10 ? v.toFixed(1) : Math.round(v)}</span>
                  <span className="hidden sm:inline">{v.toFixed(1)}</span>
                </span>
                <div className="rounded-t bg-gray-900" style={{ height: `${(v / 26) * 100}%` }} />
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between text-sm text-gray-600">
            <span>Nov 2025</span>
            <span>Dec 2026</span>
          </div>
        </div>
        <p className="!text-base">Average visits a day from Google search. December covers the first 19 days.</p>
        <h3 className="!mb-0 pt-4 text-[20px] font-semibold text-gray-900">2. They come to learn</h3>
        <p>
          In spring 2026, one of the twelve most visited pages was a course page. By December it was six. About 320
          people finished at least one lesson in the last four weeks I measured.
        </p>
        <div className="space-y-4">
          {TOP_PAGES.map(([when, n]) => (
            <div key={when} role="img" aria-label={`${when}: ${n} of the 12 most visited pages were course pages.`}>
              <div className="flex justify-between text-base text-gray-700">
                <span>{when}</span>
                <span>{n} of 12</span>
              </div>
              <div className="mt-1.5 flex gap-1">
                {Array.from({ length: 12 }, (_, i) => (
                  <span key={i} className={`h-6 flex-1 rounded-sm ${i < n ? 'bg-gray-900' : 'bg-gray-300'}`} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="!text-base">Dark blocks are course pages. From Microsoft Clarity, 30 days each time.</p>
        <h3 className="!mb-0 pt-4 text-[20px] font-semibold text-gray-900">3. They take it with them</h3>
        <p>
          In the 18 days after skills moved to the front, 23 people downloaded them, up from 8 before. Hundreds of
          people get the daily newsletter. Over four weeks, about one in eight readers clicked a story.
        </p>
        <h3 className="!mb-0 pt-4 text-[20px] font-semibold text-gray-900">4. I watch where they get stuck</h3>
        <p>
          I go through Clarity recordings, find faults and fix them. Mostly I saw people waiting for the audit. The
          screen promised 10 to 15 seconds and the progress bar was full after 12, but a typical audit took about 40.
        </p>
        <p>
          In July 2026 I made the screen honest: it now says 30 to 45 seconds and the bar moves at the real pace. The
          wait itself is still about 43 seconds. The recordings also led to fixes for dark mode and phones.
        </p>
        <h3 className="!mb-0 pt-4 text-[20px] font-semibold text-gray-900">What selling has taught me</h3>
        <p>
          My first two attempts to sell taught me what to fix. A paid audit service got no enquiries in six months. A
          paid workshop in September had 107 people waiting for approval and no payments. Some of them thought they
          already had a seat, so that test was also badly set up.
        </p>
        <h3 className="!mb-0 pt-4 text-[20px] font-semibold text-gray-900">It helped my work at NewGlobe too</h3>
        <p>
          While I was designing{' '}
          <Link href="/casestudy/cognition" className="font-medium text-gray-900 underline underline-offset-4">
            Cognition, NewGlobe&rsquo;s AI assistant
          </Link>
          , I kept going back to the patterns I had recorded. I used them most for two things: how it says no to
          questions outside its scope, and how it shows its working.
        </p>
        <h3 className="pt-4 text-[20px] font-semibold text-gray-900">What I would do differently</h3>
        <p>
          Maybe I shouldn&rsquo;t have started with patterns at all, and started with courses for designers getting
          started. My assumption that patterns would help designers was wrong.
        </p>
        <p>
          Looking at feedback from our users, I changed the direction of the project: from a library to look through, to
          a helpful resource. That was a big decision.
        </p>
      </Section>

      <Section index="08" title="What I wrote along the way">
        <p>I write about designing for AI in Bootcamp on Medium. These three got the most response.</p>
        <ul className="divide-y divide-gray-200 border-y border-gray-200">
          {ARTICLES.map(a => (
            <li
              key={a.href}
              className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <Outbound href={a.href}>{a.title}</Outbound>
              <span className="shrink-0 text-base tabular-nums text-gray-600">
                {a.claps} claps, {a.comments} comments
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <div className="mx-auto w-full max-w-[820px] px-6 pb-8">
        <p className="border-t border-gray-200 pt-8 text-base leading-relaxed text-gray-600">
          Every figure here is a dated reading, not a running total. Site figures are from December 2026, and the audit
          study is from October 2026. Medium counts are from August 2026. Older screenshots come from the Internet
          Archive or were rebuilt from the project&rsquo;s saved code.
        </p>
      </div>

      <CaseStudyFooter />
      <ScrollToTopButton />
    </main>
  );
}
