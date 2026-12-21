'use client';

import Link from 'next/link';
import { ReactNode } from 'react';

import { Pull, Section } from '../cognition/sections';
import {
  AuditReviews,
  BeforeAfter,
  CourseFinishers,
  CoursesVsPatterns,
  Findings,
  Helpers,
  HomepageOptions,
  NewScreens,
  SearchChart,
  SitePicture,
  TakeAway,
  TopPages,
  WaitScreen,
  WorkingExample,
  WorkLoop,
} from './AudienceVisuals';
import HistoryBrowser from './HistoryBrowser';
import StoryVideo from './StoryVideo';
import CaseStudyFooter from '@/components/case-studies/CaseStudyFooter';
import ScrollToTopButton from '@/components/ui/ScrollToTopButton';

const META: { label: string; value: string }[] = [
  { label: 'Role', value: 'Designed, built and run by me' },
  { label: 'Since', value: 'April 2025' },
  { label: 'Made of', value: '38 patterns, 12 courses, daily news' },
  { label: 'Status', value: 'Live, and still changing' },
];

/** Dates are when each one was added to the aiux code. Newsletter counts read 21 December 2026. */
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

/** Space around each section, and a full line between paragraphs. */
const ROOMY = 'pb-12 pt-20 md:pb-16 md:pt-32 [&>div>p]:!mb-8';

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
          What do designers need to design well with AI?
        </h1>
        <StoryVideo />
        <p className="mt-10 text-xl leading-relaxed text-gray-700 md:mt-12">
          I started with a folder of screenshots. Today it is a free site for designers, used by about 3,000 people
          every month. My answer to that question changed along the way, and people&rsquo;s behaviour changed it.
        </p>
        <Outbound
          href="https://www.aiuxdesign.guide"
          className="mt-8 inline-flex min-h-[52px] items-center rounded-lg bg-gray-900 px-6 text-lg font-medium text-white transition-colors hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
        >
          See it live at aiuxdesign.guide
        </Outbound>
        <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-gray-200 pt-10 sm:grid-cols-4">
          {META.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-sm text-gray-600">{label}</dt>
              <dd className="mt-1 text-[15px] font-medium text-gray-900">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <HistoryBrowser />

      <section className="mx-auto w-full max-w-[820px] space-y-6 px-6 pb-12 pt-20 text-[18px] leading-[1.65] tracking-[-0.01em] text-text-secondary md:pt-28 md:text-[20px] [&>p]:!mb-8 [&>p]:[text-wrap:pretty]">
        <h2 className="!mb-0 text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-text-primary md:text-[32px]">
          The problem
        </h2>
        <p>
          Figma templates, Dribbble shots and Mobbin screens show designers what an AI product <em>looks</em> like. None
          of them show how it behaves when the model is uncertain, or wrong, or slow.
        </p>
        <h2 className="!mb-0 pt-10 text-[26px] md:pt-14 font-bold leading-[1.2] tracking-[-0.02em] text-text-primary md:text-[32px]">
          How I worked
        </h2>
        <WorkLoop />
        <h2 className="!mb-0 pt-10 text-[26px] md:pt-14 font-bold leading-[1.2] tracking-[-0.02em] text-text-primary md:text-[32px]">
          How it started
        </h2>
        <p>
          I was working on AI products at NewGlobe, and I wanted to know how other people were solving the same
          problems. So I saved screenshots of good design and bad design, all from real shipped products. They went into
          a folder called aiuxdesignpatterns.
        </p>
      </section>

      {/* Same width as the text, with clear space on both sides. */}
      <div className="mx-auto w-full max-w-[820px] px-6 py-8 md:py-14 [&_p]:!mb-0">
        <Pull>The reference I wanted didn&rsquo;t exist, so the first version of this was just me keeping notes.</Pull>
      </div>

      <Section className={ROOMY} index="01" title="I thought designers needed examples">
        <p>
          Eventually the folder seemed worth putting somewhere other than my own machine. In April 2025 I put it online
          as a library of examples.
        </p>
      </Section>

      <Section className={ROOMY} index="02" title="Then I saw a screenshot wasn’t enough">
        <p>
          Looking at the Human-in-the-Loop page, I realised a screenshot still wasn&rsquo;t enough. You cannot tell from
          a static image what happens when a reviewer disagrees with the model. So I built a small working version and
          put it under the screenshots, for my own reference.
        </p>
        <p>
          A working example answers the question a screenshot leaves open. Every pattern got one, along with an honest
          account of when the pattern is the wrong choice.
        </p>
        <WorkingExample />
      </Section>

      <Section className={ROOMY} index="03" title="Designers asked for something else">
        <p>
          I ran a survey asking what would make the site more useful. Over 60% wanted something that closed the gap
          between design and engineering, not more patterns. So I wrote courses. There are twelve now.
        </p>
        <p>
          They became the reason most people find the site. Over the last six months, search visits to courses doubled
          while patterns stayed flat.
        </p>
        <CoursesVsPatterns />
        <p>
          One likely reason is that Google now answers &ldquo;what is&rdquo; searches on its own page. It can define a
          pattern for you. It can&rsquo;t take you through a course.
        </p>
        <p>Courses have their own problem. Most people finish one or two lessons and leave.</p>
        <CourseFinishers />
        <p>
          I saw that people needed to learn from the basics. So I started building courses for designers who are just
          getting started.
        </p>
        <SitePicture
          src="/images/casestudy/aiex/courses-dec-2026.jpg"
          alt="The courses page asking What do you want to learn about AI UX, with questions to choose from"
          note="The courses page now starts from the question someone arrives with."
          showTo={1100}
        />
      </Section>

      <Section className={ROOMY} index="04" title="Then I built them a tool">
        <p>
          If 38 patterns describe what good looks like, could one system read <em>any</em> interface against all of them
          and say something useful? The audit tool is where I went to find out. Upload a screenshot and it lists what
          could be better. In May 2026 I made it the front door.
        </p>
        <p>
          Few people came looking for it. In the six months to September 2026 it got 12 visits from search. One course
          page got 205.
        </p>
        <div className="!mt-12 grid gap-10 border-t border-gray-200 pt-12 sm:grid-cols-2">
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
        <h3 className="!mb-0 pt-8 text-[24px] md:pt-10 font-semibold text-gray-900">How I tested it</h3>
        <p>
          I reviewed 41 audits by hand, asking one question each time: would I be happy if a real person got this? Then
          Claude reviewed the same 41 without seeing my answers. We disagreed on 13, and I made the final call.
        </p>
        <AuditReviews />
        <p>Then I checked every finding, one by one. Many of the guesses were in audits I had passed.</p>
        <Findings />
        <p>
          The instructions let the tool report things it couldn&rsquo;t see. I changed them, so now those become
          questions for the designer to check.
        </p>
        <h3 className="!mb-0 pt-8 text-[24px] md:pt-10 font-semibold text-gray-900">
          The same guess, before and after
        </h3>
        <BeforeAfter />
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
        <h3 className="!mb-0 pt-8 text-[24px] md:pt-10 font-semibold text-gray-900">
          Then I tried a new set of screens
        </h3>
        <p>
          Guesses fell on the screens I had used while fixing it. On screens the tool hadn&rsquo;t seen, they barely
          fell, so this is still open.
        </p>
        <NewScreens />
        <h3 className="!mb-0 pt-8 text-[20px] md:pt-10 font-semibold text-gray-900">
          I built a prompts page too, then took it out
        </h3>
        <p>
          In November 2025 I added a page of prompts to copy into Figma. People never came looking for prompts, and the
          data said the same: its pages have had 19 visits from search, out of about 3,800 for the whole site. By
          February 2026 I had taken it off the menu. The page is still there for search engines to find.
        </p>
      </Section>

      <Section className={ROOMY} index="05" title="What was missing was a bridge">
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
        <h3 className="!mb-0 pt-8 text-[24px] md:pt-10 font-semibold text-gray-900">
          What the homepage could ask people to do
        </h3>
        <HomepageOptions />
        <p>Skills have led the homepage since 3 December 2026.</p>
        <p>
          It is a promising start. In the first 18 days, 23 people downloaded skills, up from 8 in the 18 days before. I
          also stopped asking for an email that day, so both changes played a part.
        </p>
        <SitePicture
          src="/images/casestudy/aiex/home-dec-2026.jpg"
          alt="The aiuxdesign.guide homepage in December 2026: AIUX skills for your AI tool"
          note="The homepage in December 2026."
          showTo={895}
        />
      </Section>

      <Section className={ROOMY} index="06" title="I kept finding bugs, so I built agents to catch them">
        <p>
          One person can&rsquo;t check every page after every change. So these run without me, and I make the calls.
        </p>
        <Helpers />
        <p>
          In its first weekly check, the QA agent warned that a poll page could show a newsletter I hadn&rsquo;t sent
          yet. I fixed it the next day.
        </p>
        <p>
          The agents need checking too. Some weekly checks have stopped before finishing. When that happens, I get a
          report saying so.
        </p>
      </Section>

      <Section
        className={ROOMY}
        index="07"
        title="It found its audience. Next is testing if people are willing to pay."
      >
        <h3 className="!mb-0 pt-8 text-[24px] md:pt-10 font-semibold text-gray-900">1. More people find it</h3>
        <p>Search visits grew from less than one a day to about twenty.</p>
        <SearchChart />
        <h3 className="!mb-0 pt-8 text-[24px] md:pt-10 font-semibold text-gray-900">2. People come to learn</h3>
        <p>
          In spring 2026, one of the twelve most visited pages was a course page. By December it was six. About 320
          people finished at least one lesson in the last four weeks I measured.
        </p>
        <TopPages />
        <h3 className="!mb-0 pt-8 text-[24px] md:pt-10 font-semibold text-gray-900">
          3. People take the skills with them
        </h3>
        <p>
          More people downloaded the skills once they moved to the front. Hundreds of people get the daily newsletter,
          and some of them click through to read more.
        </p>
        <TakeAway />
        <h3 className="!mb-0 pt-8 text-[24px] md:pt-10 font-semibold text-gray-900">
          4. I watch where people get stuck
        </h3>
        <p>
          I go through Clarity recordings, find faults and fix them. Mostly I saw people waiting for the audit, on a
          screen that promised it would be quick.
        </p>
        <WaitScreen />
        <p>
          The wait is about the same, but the screen is now honest about it. The audit sends everything back at once, so
          any progress bar was made up. I took it out. The recordings also led to fixes for dark mode and phones.
        </p>
        <h3 className="!mb-0 pt-8 text-[20px] md:pt-10 font-semibold text-gray-900">What selling has taught me</h3>
        <p>
          My first two attempts to sell taught me what to fix. A paid audit service got no enquiries in six months. A
          paid workshop in September had 107 people waiting for approval and no payments. Some of them thought they
          already had a seat, so that test was also badly set up.
        </p>
        <h3 className="!mb-0 pt-8 text-[20px] md:pt-10 font-semibold text-gray-900">
          It helped my work at NewGlobe too
        </h3>
        <p>
          While I was designing{' '}
          <Link href="/casestudy/cognition" className="font-medium text-gray-900 underline underline-offset-4">
            Cognition, NewGlobe&rsquo;s AI assistant
          </Link>
          , I kept going back to the patterns I had recorded. I used them most for two things: how it says no to
          questions outside its scope, and how it shows its working.
        </p>
        <h3 className="!mb-0 pt-8 text-[20px] md:pt-10 font-semibold text-gray-900">What I would do differently</h3>
        <p>
          Maybe I shouldn&rsquo;t have started with patterns at all, and started with courses for designers getting
          started. My assumption that patterns would help designers was wrong.
        </p>
        <p>
          Looking at feedback from our users, I changed the direction of the project: from a library to look through, to
          a helpful resource. That was a big decision.
        </p>
      </Section>

      <Section className={ROOMY} index="08" title="What I wrote along the way">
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
