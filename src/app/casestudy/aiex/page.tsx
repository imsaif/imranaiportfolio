'use client';

import { Figure, Pull, Section } from '../cognition/sections';
import CaseStudyFooter from '@/components/case-studies/CaseStudyFooter';
import ScrollToTopButton from '@/components/ui/ScrollToTopButton';

const META: { label: string; value: string }[] = [
  { label: 'Role', value: 'Designed, built and run by me' },
  { label: 'Since', value: 'April 2025' },
  { label: 'Made of', value: '38 patterns, 12 courses, daily news' },
  { label: 'Status', value: 'Live at aiuxdesign.guide' },
];

const CHAPTERS = [
  { when: 'Apr 2025', what: 'Examples', learned: 'Pictures were not enough' },
  { when: 'Then', what: 'Working demos', learned: 'People could try it' },
  { when: 'Oct 2025', what: 'Courses', learned: 'What people search for' },
  { when: 'Nov 2025', what: 'An audit tool', learned: 'Few came for it' },
  { when: 'Aug 2026', what: 'Skills', learned: 'A bridge to their work' },
];

/** Average Google search visits a day. Null = no daily record was saved. */
const SEARCH: [string, number | null][] = [
  ['Nov 2025', 0.7],
  ['Dec', 0.8],
  ['Jan 2026', 2.2],
  ['Feb', 3.0],
  ['Mar', 4.9],
  ['Apr', 5.4],
  ['May', 5.5],
  ['Jun', 5.7],
  ['Jul', null],
  ['Aug', 14.4],
  ['Sep', 17.9],
  ['Oct', 19.4],
  ['Nov', 16.9],
];

const CLICKS: { name: string; rows: [string, number][] }[] = [
  { name: 'Courses', rows: [['Jun to Sep', 569], ['Sep to Dec', 1200]] },
  { name: 'Patterns', rows: [['Jun to Sep', 454], ['Sep to Dec', 478]] },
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
        <p className="text-base text-gray-600">aiuxdesign.guide, my own product</p>
        <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-gray-900 md:text-[56px]">
          What do designers need to design AI well?
        </h1>
        <p className="mt-6 text-xl leading-relaxed text-gray-700">
          I started with a folder of screenshots. Twenty months later it is a free site that about 3,100 people visit in
          four weeks. My answer to that question changed along the way, and people&rsquo;s behaviour changed it.
        </p>
        <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-gray-200 pt-8 sm:grid-cols-4">
          {META.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-sm text-gray-600">{label}</dt>
              <dd className="mt-1 text-[15px] font-medium text-gray-900">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <ol className="mx-auto mt-14 grid w-full max-w-5xl px-6 md:grid-cols-5">
        {CHAPTERS.map(c => (
          <li
            key={c.what}
            className="relative border-l-2 border-gray-900 pb-8 pl-6 last:pb-0 md:border-l-0 md:border-t-2 md:pb-0 md:pl-0 md:pr-5 md:pt-6"
          >
            <span
              aria-hidden
              className="absolute -left-[8px] top-1 h-3.5 w-3.5 rounded-full bg-gray-900 md:-top-[8px] md:left-0"
            />
            <span className="block text-sm text-gray-600">{c.when}</span>
            <span className="mt-1 block text-[20px] font-semibold leading-snug text-gray-900">{c.what}</span>
            <span className="mt-1 block text-base text-gray-700">{c.learned}</span>
          </li>
        ))}
      </ol>

      <Section index="01" title="I thought they needed examples">
        <p>
          I was designing for AI, with AI, and I wanted to know how other people were solving the same problems. Figma
          templates and Dribbble shots show you what an AI product <em>looks</em> like. None of them show you how it
          behaves when the model is uncertain, or wrong, or slow.
        </p>
        <p>
          So I made a folder called aiuxdesignpatterns and started saving screenshots of real shipped products.
          Eventually it seemed worth putting somewhere other than my own machine.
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
        <p>Few people came looking for it. In the six months to September 2026 it got 12 visits from
          search. One course page got 205.</p>
        <div className="grid gap-8 border-t border-gray-200 pt-8 sm:grid-cols-2">
          <div>
            <h3 className="text-[20px] font-semibold text-gray-900">The user was me</h3>
            <p className="mt-2 text-[17px] leading-relaxed md:text-[18px]">
              In one fortnight the audit looked broken for most people. Before building fixes, I grouped the visits.
              Six of the seven were my own testing. My test visits are now marked, so they stay out of the numbers.
            </p>
          </div>
          <div>
            <h3 className="text-[20px] font-semibold text-gray-900">The tool was guessing</h3>
            <p className="mt-2 text-[17px] leading-relaxed md:text-[18px]">
              I checked 116 of its findings by hand, and 94 were about things a screenshot can&rsquo;t show. Many of
              those now appear as questions to check. On screens it hadn&rsquo;t seen, the number of guesses barely
              fell, so this is still open.
            </p>
          </div>
        </div>
      </Section>

      <Section index="05" title="Then I found they needed a bridge">
        <p>
          The data said people weren&rsquo;t interested in a new tool. User feedback said what they needed was a
          resource: a bridge between the AI tool they already use and their goal of designing.
        </p>
        <p>
          So I changed the homepage to skills. Each pattern now downloads as a skill that an AI tool uses while it
          builds, which connects the patterns to the work. Skills have led the homepage since 3 December 2026, and it is
          too early to see the result.
        </p>
      </Section>
      <Figure
        src="/images/casestudy/aiex/home-dec-2026.jpg"
        alt="The aiuxdesign.guide homepage in December 2026: AIUX skills for your AI tool"
        caption="The homepage in December 2026."
        width={1920}
        height={1200}
      />

      <Section index="06" title="It found its audience. Next, it needs to earn.">
        <p>
          Designers find it and come back. Search visits grew from less than one a day to about twenty, and 319 people get
          the daily newsletter. The next step is turning that audience into income.
        </p>
        <div
          role="img"
          aria-label="Average visits a day from Google search, rising from 0.7 in November 2025 to 19.4 in October 2026 and 16.9 in early November. July has no record."
          className="pt-2"
        >
          <div className="flex h-[220px] items-end gap-1 border-b border-gray-400 md:gap-2">
            {SEARCH.map(([m, v]) => (
              <div key={m} className="flex h-full min-w-0 flex-1 flex-col justify-end text-center">
                <span className="text-[11px] tabular-nums text-gray-700 sm:text-sm">{v === null ? '?' : v.toFixed(1)}</span>
                <div
                  className={v === null ? 'h-0' : 'rounded-t bg-gray-900'}
                  style={v === null ? undefined : { height: `${(v / 22) * 100}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between text-sm text-gray-600">
            <span>Nov 2025</span>
            <span>Nov 2026</span>
          </div>
        </div>
        <p className="!text-base">
          Average visits a day from Google search. July has no record. June, August and the last bar cover part of the
          month.
        </p>
        <p>
          My first two attempts to sell taught me what to fix. A paid audit service got no enquiries in six
          months. A paid workshop in
          September had 107 people waiting for approval and no payments. Some of them thought they already had a seat,
          so that test was also badly set up. It didn&rsquo;t sell, but I learned from it.
        </p>
        <h3 className="pt-4 text-[20px] font-semibold text-gray-900">What I would do differently</h3>
        <p>
          Maybe I shouldn&rsquo;t have started with patterns at all, and started with courses for designers getting
          started. My assumption that patterns would help designers was wrong.
        </p>
        <p>
          Looking at feedback from our users, I changed the direction of the project: from a library to look through,
          to a helpful resource. That was a big decision.
        </p>
      </Section>

      <div className="mx-auto w-full max-w-[820px] px-6 pb-8">
        <p className="border-t border-gray-200 pt-8 text-base leading-relaxed text-gray-600">
          Every figure here is a dated reading, not a running total. Site figures are from December 2026, and the audit
          study is from October 2026.
        </p>
      </div>

      <CaseStudyFooter />
      <ScrollToTopButton />
    </main>
  );
}
