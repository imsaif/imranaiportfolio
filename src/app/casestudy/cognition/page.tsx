'use client';

import {
  Ask,
  BODY,
  BuildCalls,
  CAP,
  Findings,
  H2,
  ModesCompare,
  PatternLink,
  PhoneDemo,
  Rail,
  Reply,
  ReplyCard,
  Screen,
  TAG,
  TestingLoop,
  TEXT,
  VoiceStrip,
  WIDE,
} from './parts';
import { DeviceRow, StagedEmbed } from './visuals';
import CaseStudyFooter from '@/components/case-studies/CaseStudyFooter';
import ScrollToTopButton from '@/components/ui/ScrollToTopButton';

import Image from 'next/image';

import StoryVideo from './StoryVideo';

const LINK = 'border-b border-gray-400 text-text-primary transition-colors hover:border-gray-900';

const CLIPS: { src: string; who: string; role: string; quote: string }[] = [
  {
    src: 'ng-jigawa-delegation',
    who: 'Jigawa State\u2019s delegation',
    role: 'asked to stand by Dr Shannon May',
    quote: 'Some of those people are in the room. From Jigawa State, please stand up.',
  },
  {
    src: 'ng-shannon-cognition',
    who: 'Jay Kimmelman, co-founder, NewGlobe',
    role: 'presenting to ministers, with Dr Shannon May speaking',
    quote: 'They can use Cognition to do deep analysis and have complex reports in seconds.',
  },
  {
    src: 'ng-commissioner-emelah',
    who: 'HCE Gentle Emelah',
    role: 'Commissioner of Education, Bayelsa State',
    quote:
      'I interact with Cognition, and Cognition gives me what I need in a split second. For me, it\u2019s a great leap educationally.',
  },
  {
    src: 'ng-haruna-musa',
    who: 'Haruna Musa',
    role: 'Executive Chairman, Universal Basic Education Board, Jigawa State',
    quote: 'We have a tool already on NewGlobe, which is called the Cognitive AI.',
  },
];

const OUTCOME: [string, string][] = [
  ['Live', 'in Bayelsa and Jigawa States, Nigeria'],
  ['Unveiled', 'at the Education World Forum, London, May 2026'],
  ['Design lead', 'with NewGlobe\u2019s product and engineering leads'],
];

const READERS: [string, string][] = [
  ['Ministry leaders', 'A short, defensible answer for cabinet and the press.'],
  ['Regional directors', 'Their region against last term, before a 9am briefing.'],
  ['Programme leads', 'Brief upward, intervene downward, fast.'],
];

const TRIED: [string, string][] = [
  ['A smarter dashboard', 'The numbers stay somewhere you have to go and find.'],
  ['A WhatsApp bot', 'A government system in personal WhatsApp, with no owner.'],
  ['A desktop app', 'Always running felt like being watched.'],
];

const WELCOME = [
  {
    when: 'January 2026',
    src: '/images/casestudy/cognition/welcome-jan-2026-crop.png',
    alt: 'January 2026: Welcome to Cognition, a paragraph about the product, and four sample prompts naming KwaraLEARN, JigawaUNITE and BayelsaPRIME',
    note: 'Explains itself in a paragraph. The prompts read like database queries.',
    pattern: false,
  },
  {
    when: 'May 2026',
    src: '/images/casestudy/cognition/welcome-may-2026-crop.png',
    alt: 'May 2026: Hello, Tosin. Ask anything about your programmes, and three suggested questions about Jigawa',
    note: 'Greets the education leader by name and asks about their own programme.',
    pattern: true,
  },
];

const FINDINGS: [string, string, string][] = [
  [
    'Slow answers',
    'Early builds took eight to ten minutes to answer. The target was 30 seconds.',
    'A status line shows each step, so people can see it is still working during a long wait. Lite became the default.',
  ],
  [
    'Leaky programme lines',
    'Answers needed firmer walls between one programme\u2019s data and another\u2019s.',
    'Stricter guardrails: no phrasing returns data from a programme you don\u2019t have.',
  ],
  ['Hidden logout', 'It sat behind a click, and nobody found it.', 'Logout always visible.'],
  [
    'Blue theme',
    'A blue theme was requested.',
    'I measured the brand blue first: text passed, controls and charts failed. White stayed.',
  ],
];

/**
 * Cognition: conversational AI for government education leaders at NewGlobe.
 *
 * Decision-led: the outcome first, a short problem band, then three decisions, each a claim
 * headline with the screen that proves it. The product is public: NewGlobe unveiled it at the
 * Education World Forum in May 2026. Screens are design files or rebuilt from the running build,
 * on synthetic figures; no real school or person is named.
 */
export default function CognitionCaseStudy() {
  return (
    <main className="bg-white pb-8 pt-28 md:pt-32 [&_p]:!mb-0">
      <Rail />

      {/* ---------- Opening ---------- */}
      <header className={TEXT}>
        <p className="text-[17px] text-[#5b6475]">Cognition, NewGlobe, 2026</p>
        <h1 className="mt-4 text-[40px] font-bold leading-[1.04] tracking-[-0.02em] text-text-primary md:text-[64px]">
          A quiet interface for asking hard questions.
        </h1>
        <p className="mt-5 text-[20px] leading-[1.5] text-[#334155] md:text-[22px]">
          Conversational AI that answers government education leaders from their own programme data, and never shows one
          state another&rsquo;s numbers.
        </p>
        <dl className="mt-11 grid gap-6 border-t border-[#e2e5ea] pt-7 sm:grid-cols-3 sm:gap-8">
          {OUTCOME.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[24px] font-bold text-text-primary md:text-[26px]">{k}</dt>
              <dd className="mt-1 text-[15px] leading-[1.5] text-[#5b6475]">{v}</dd>
            </div>
          ))}
        </dl>
        {/* Phones and laptops only: on wide screens the rail does this job. */}
        <p className="mt-6 text-[17px] leading-[1.6] text-[#5b6475] min-[1360px]:hidden">
          Inside:{' '}
          <a href="#d1" className={LINK}>
            two modes named for the question
          </a>
          ,{' '}
          <a href="#d2" className={LINK}>
            saying so when it can&rsquo;t answer
          </a>
          , and{' '}
          <a href="#d3" className={LINK}>
            letting testing settle arguments
          </a>
          .
        </p>
      </header>

      <div className={`${WIDE} mt-14`}>
        <StoryVideo />
      </div>

      {/* ---------- The problem ---------- */}
      <section id="problem" className="mt-24 scroll-mt-24 bg-[#f5f6f8] py-20 md:mt-[120px] md:py-24">
        <div className={`${WIDE} grid gap-10 md:grid-cols-[1.1fr_1fr] md:gap-[72px]`}>
          <blockquote>
            <p className="text-[28px] font-bold leading-[1.22] text-text-primary md:text-[36px]">
              &ldquo;A minister doesn&rsquo;t want a dashboard. They want an answer they can repeat in the next
              room.&rdquo;
            </p>
            <cite className={`${CAP} block not-italic`}>Field note from the commercial team</cite>
          </blockquote>
          <p className={BODY}>
            NewGlobe&rsquo;s dashboards were real and used, but they leave the work to you. Education leaders had a
            question, a meeting in an hour and a phone in hand. My interviews, on top of NewGlobe&rsquo;s persona
            research, gave three readers.
          </p>
        </div>

        <ul className={`${WIDE} mt-16 grid gap-8 sm:grid-cols-3 sm:gap-12`}>
          {READERS.map(([who, need]) => (
            <li key={who}>
              <p className="text-[20px] font-bold text-text-primary">{who}</p>
              <p className="mt-1.5 text-[17px] leading-[1.6] text-[#334155]">{need}</p>
            </li>
          ))}
        </ul>

        <div className={`${WIDE} mt-20`}>
          <h2 className="text-[24px] font-bold text-text-primary">Before chat, we tried three other shapes.</h2>
          <ul className="mt-[18px] grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRIED.map(([t, d]) => (
              <li key={t} className="rounded-[14px] border border-[#e2e5ea] bg-white p-[22px]">
                <p className="text-[15px] text-[#5b6475]">Dropped</p>
                <p className="mt-1.5 text-[18px] font-semibold text-text-primary">{t}</p>
                <p className={CAP}>{d}</p>
              </li>
            ))}
            <li className="rounded-[14px] border border-[#162036] bg-[#162036] p-[22px] text-white">
              <p className="text-[15px] text-[#c9d0dc]">Chosen</p>
              <p className="mt-1.5 text-[18px] font-semibold">A chat behind a NewGlobe login</p>
              <p className="mt-3 text-[15px] leading-[1.5] text-[#c9d0dc]">
                Settled who owned it and who could see what.
              </p>
            </li>
          </ul>

          <figure className="mt-14 grid gap-10 md:grid-cols-2 md:gap-8">
            {WELCOME.map(w => (
              <div key={w.when}>
                <p className={TAG}>{w.when}</p>
                <Screen>
                  <Image
                    src={w.src}
                    alt={w.alt}
                    width={900}
                    height={562}
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="h-auto w-full"
                  />
                </Screen>
                <p className={CAP}>
                  {w.note}
                  {w.pattern ? <PatternLink name="Contextual Assistance" slug="contextual-assistance" /> : null}
                </p>
              </div>
            ))}
          </figure>
        </div>
      </section>

      {/* ---------- Decision 1 ---------- */}
      <section id="d1" className="scroll-mt-24 pt-24 md:pt-[120px]">
        <div className={TEXT}>
          <H2>Two modes, named for the kind of question.</H2>
          <p className={BODY}>
            The proposal was three effort levels, which an education leader has no way to judge. I proposed Lite, for a
            number you can check yourself, and Pro, which checks its own work first, for a decision you plan to act on.
            Lite was what people used.
          </p>
        </div>
        <ModesCompare />
        <div className={`${WIDE} mt-10 hidden md:block`}>
          <StagedEmbed
            src="/mockups/cognition/prompt-to-answer/index.html?scene=full"
            title="Cognition: a question answered in Lite, then a follow-up in Pro"
            ratio="1400 / 720"
            caption="One question answered in Lite, then a follow-up in Pro, with its working folded to one line above the answer."
          />
        </div>
        <div className="mt-12 md:hidden">
          <PhoneDemo />
        </div>
      </section>

      {/* ---------- Changing course ---------- */}
      <section
        id="change"
        className={`${TEXT} scroll-mt-24 pt-24 md:grid md:grid-cols-[1fr_240px] md:items-center md:gap-12`}
      >
        <div>
          <h2 className="mb-[18px] text-[26px] font-bold leading-[1.2] text-text-primary md:text-[32px]">
            I dropped my programme picker so each programme could have its own address.
          </h2>
          <p className={BODY}>
            I designed one Cognition with a programme selector. The data was already split by programme, and the team
            worried a picker would add friction: leaders might not relate to choosing a programme, or switch easily
            between them. After feedback from the Product Director, the CTO and the field team, I backed the simpler
            route: each programme gets its own address, showing only its data.
          </p>
        </div>
        <figure className="mx-auto mt-10 w-[240px] md:mt-0">
          <div className="overflow-hidden rounded-[22px] border-[6px] border-[#162036] bg-white">
            <Image
              src="/images/casestudy/cognition/phone-jigawa-home.png"
              alt="Cognition on a phone for JigawaUNITE: the programme logo, Hello, John, and one suggested question"
              width={328}
              height={730}
              sizes="240px"
              className="block h-auto w-full"
            />
          </div>
          <figcaption className={`${CAP} text-center`}>JigawaUNITE&rsquo;s own address, in the Figma file.</figcaption>
        </figure>
      </section>

      {/* ---------- Decision 2 ---------- */}
      <section id="d2" className="scroll-mt-24 pt-24 md:pt-[120px]">
        <div className={TEXT}>
          <H2>When it can&rsquo;t answer well, it says so.</H2>
          <p className={BODY}>
            At the 80% accuracy floor, one answer in five could be off, and the person reading it may repeat it to a
            minister. So it answers from programme data only, asks back when a question is vague, and every answer can
            be marked.
          </p>
        </div>

        <figure className={`${TEXT} mt-12`}>
          <Screen>
            <div className="px-5 pb-6 pt-7 sm:px-8">
              <Ask size="md">Show me the worst performing school in the last term</Ask>
              <Reply>
                <div className="text-[16px] leading-[1.6]">
                  <p>
                    I need to clarify what you mean by &ldquo;worst performing.&rdquo; Here are the main indicators
                    available:
                  </p>
                  <ol className="my-3 ml-[22px] list-decimal">
                    <li>
                      <b>Lesson completion</b>: scheduled lessons actually taught
                    </li>
                    <li>
                      <b>Teacher attendance</b>: teachers present at school
                    </li>
                    <li>
                      <b>Pupils present</b>: pupils in attendance
                    </li>
                    <li>
                      <b>Teacher coverage</b>: classrooms with an assigned teacher
                    </li>
                    <li>
                      <b>School leader present</b>: school leaders at school
                    </li>
                  </ol>
                  <p>Which should I use? Or should I rank schools across several?</p>
                </div>
              </Reply>
              <span className="mt-4 inline-block rounded-full bg-[#eceff3] px-2.5 py-1 text-[13px] font-semibold text-text-primary">
                &#9889; Lite
              </span>
            </div>
          </Screen>
          <figcaption className={CAP}>
            Rebuilt from the running build: asked to rank schools, it asks which measure first.
            <PatternLink name="Mixed-Initiative Control" slug="mixed-initiative-control" />
          </figcaption>
        </figure>

        <figure className={`${WIDE} mt-20 md:mt-[88px]`}>
          <div className="grid gap-8 md:grid-cols-3">
            <ReplyCard title="No data" ask="What was teacher attendance on 25 December?">
              No attendance was recorded for 25 December. It was a non-working day, so there is nothing to report rather
              than a zero.
            </ReplyCard>
            <ReplyCard title={'Can\u2019t answer'} ask="Which schools will fall behind next term?">
              I can&rsquo;t predict future results. I answer from recorded programme data: attendance, lesson completion
              and school counts. You could ask how lesson completion changed this term.
            </ReplyCard>
            <ReplyCard title="Not your programme" ask="Compare Jigawa with Kwara">
              You have access to JigawaUNITE only, so I can&rsquo;t include data from other programmes.
            </ReplyCard>
          </div>
          <figcaption className={`${CAP} mt-4`}>Behaviour from the V1 spec I wrote with the team.</figcaption>
        </figure>

        <figure className={`${WIDE} mt-24 grid gap-10 md:mt-[104px] md:grid-cols-2 md:gap-8`}>
          <div className="flex flex-col">
            <p className={TAG}>Before: the working showed every failed query</p>
            <Screen className="flex-1">
              <div className="px-6 py-[22px]">
                <Ask>Compare this school across the last five terms. Is it improving?</Ask>
                <Reply>
                  <p className="text-[11px] tracking-[.06em] text-[#5b6475]">THOUGHT &#8963;</p>
                  <p className="mt-2 font-mono text-[13px] leading-[1.55] text-[#475569]">
                    Now let me build a query for term-by-term performance&hellip; Let me rewrite the query with a
                    different approach&hellip; I see the issue: ClickHouse requires a proper equality condition in the
                    JOIN ON clause. Let me restructure&hellip; Let me remove the null values from the chart&hellip;
                  </p>
                </Reply>
              </div>
            </Screen>
            <p className={CAP}>Database errors, retries and table names, shown to an education leader.</p>
          </div>
          <div className="flex flex-col">
            <p className={TAG}>After: one plain line it owns</p>
            <Screen className="flex-1">
              <div className="px-6 py-[22px]">
                <Ask>What was lesson completion in Liberia on Christmas Day?</Ask>
                <Reply>
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-[#e2b4b4] px-3.5 py-3">
                    <p className="text-[15px]">Something went wrong on our end. Please try again.</p>
                    <span className="whitespace-nowrap rounded-full border border-[#cfd5de] px-3.5 py-1.5 text-[14px] font-semibold">
                      Retry
                    </span>
                  </div>
                </Reply>
              </div>
            </Screen>
            <p className={CAP}>
              The machinery stays out of sight. If it can&rsquo;t recover, it says so and offers a retry.
              <PatternLink name="Error Recovery" slug="error-recovery" />
            </p>
          </div>
        </figure>

        <figure className={`${WIDE} mt-24 md:mt-[104px]`}>
          <Image
            src="/images/casestudy/cognition/phone-trio.png"
            alt="Three phone screens from the Figma file: an answer with a lesson completion chart, the menu drawer with history, theme and logout, and the composer listening to voice"
            width={1812}
            height={1278}
            sizes="(min-width: 1200px) 1152px, 100vw"
            className="h-auto w-full rounded-2xl"
          />
          <figcaption className={CAP}>
            From the Figma file, at phone width: an answer with its chart, the menu, and voice listening.
          </figcaption>
        </figure>

        <VoiceStrip />
      </section>

      {/* ---------- Decision 3 ---------- */}
      <section id="d3" className="scroll-mt-24 pt-24 md:pt-[120px]">
        <div className={TEXT}>
          <H2>About 25 colleagues tested it first.</H2>
          <p className={BODY}>
            Before any education leader saw it, about 25 people inside NewGlobe used it for real. Ten leaders asked the
            questions they would normally send to an analyst. Fifteen of the team checked every answer against
            Spotlight, the dashboard Cognition had to match. Each week we went through the log together and turned what
            we found into tickets for the next sprint.
          </p>
        </div>
        <TestingLoop />
        <Findings rows={FINDINGS} />
      </section>

      {/* ---------- How it was made ---------- */}
      <section id="made" className="scroll-mt-24 pt-24 md:pt-[120px]">
        <div className={TEXT}>
          <H2>How it was made</H2>
          <p className={BODY}>
            A front-end engineer built it, with the engineering leads and the solution architect. I sat in the daily
            stand-up and reviewed each day&rsquo;s build, and what I found went in as tickets.
          </p>
        </div>
        <figure className={`${WIDE} mt-12 grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-12`}>
          <Screen bar={false}>
            <Image
              src="/images/casestudy/cognition/figma-file-clean.png"
              alt="The Cognition Figma file zoomed out: rows of desktop, phone and tablet screens, and the app icon at every size"
              width={1304}
              height={1480}
              sizes="(min-width: 1024px) 620px, 100vw"
              className="h-auto w-full"
            />
          </Screen>
          <figcaption>
            <h3 className="text-[20px] font-bold text-text-primary">The handover was tokens</h3>
            <p className="mt-3 text-[17px] leading-[1.6] text-[#334155]">
              Colour, type and spacing in Figma, and a working prototype in Figma Make on the same tokens.
            </p>
            <p className={CAP}>The Figma file at handover: desktop, phone and tablet screens, and the app icon.</p>
          </figcaption>
        </figure>
        <BuildCalls />
        <div className="mt-10">
          <DeviceRow
            groups={[
              {
                frame: 'none',
                caption:
                  'Education leaders work from Android tablets, so Cognition installs as a web app, from 360 pixels up to tablet.',
                items: [
                  {
                    src: '/images/casestudy/cognition/tablet-install-prompt.png',
                    alt: 'Cognition on a tablet in portrait, with an Install Cognition prompt above the composer',
                    label: 'Tablet, install prompt',
                    width: 1200,
                    height: 1848,
                  },
                ],
              },
              {
                frame: 'device',
                caption: 'With the keyboard up, the suggestions and the composer stay visible.',
                items: [
                  {
                    src: '/images/casestudy/cognition/screen-360.png',
                    alt: 'The opening screen at 360 by 800, a budget Android phone',
                    label: '360px phone',
                    width: 360,
                    height: 800,
                  },
                  {
                    src: '/images/casestudy/cognition/phone-typing.png',
                    alt: 'The opening screen on a phone with the keyboard open and a question typed into the composer',
                    label: 'Typing',
                    width: 366,
                    height: 813,
                  },
                ],
              },
            ]}
          />
        </div>
      </section>

      {/* ---------- Unveiled ---------- */}
      <section
        id="close"
        className="mt-24 scroll-mt-24 bg-[#162036] pb-[104px] pt-24 text-white md:mt-[120px]"
        style={{ colorScheme: 'only light' }}
      >
        <div className={TEXT}>
          <H2 light>Unveiled in London, live in two states.</H2>
          <p className="text-[18px] leading-[1.6] text-[#d5dae3] md:text-[19px]">
            NewGlobe presented Cognition at the{' '}
            <a
              href="https://newglobe.education/enterprise-ai.html#unveiling"
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-white/40 text-white transition-colors hover:border-white"
            >
              Education World Forum
            </a>{' '}
            in May 2026, and ministers queried live systems.
          </p>
        </div>
        <blockquote className={`${TEXT} mt-12`}>
          <p className="text-[26px] font-bold leading-[1.25] text-white md:text-[34px]">
            &ldquo;This is more powerful than the dashboard. I am talking to my education system.&rdquo;
          </p>
          <cite className="mt-4 block text-[15px] not-italic text-[#aab3c2]">
            Hon. Gentle Emelah, Commissioner for Education, Bayelsa State, quoted by NewGlobe
          </cite>
        </blockquote>
        <figure className="mx-auto mt-12 w-full max-w-[1200px] px-6">
          <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5" role="list">
            {CLIPS.map(({ src, who, role, quote }) => (
              <li key={src} className="flex flex-col">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={`/videos/casestudy/cognition/${src}.jpg`}
                  className="aspect-[9/16] w-full rounded-xl bg-black object-cover"
                  aria-label={`${who}: ${quote}`}
                >
                  <source src={`/videos/casestudy/cognition/${src}.mp4`} type="video/mp4" />
                </video>
                <p className="mt-4 text-[16px] font-medium leading-[1.45] text-white">&ldquo;{quote}&rdquo;</p>
                <p className="mt-2 text-[14px] leading-[1.45] text-[#aab3c2]">
                  <span className="font-medium text-white">{who}</span>, {role}
                </p>
              </li>
            ))}
          </ul>
          <figcaption className="mt-6 text-sm text-[#aab3c2]">
            Footage: NewGlobe, Education World Forum, London, May 2026. Quotes transcribed from the film.
          </figcaption>
        </figure>
      </section>

      <div className={`${TEXT} mt-12 pb-8`}>
        <p className="border-t border-gray-200 pt-8 text-base leading-relaxed text-gray-600">
          Most screens are design files or rebuilt from the running build, on synthetic figures, so no school or person
          is named. NewGlobe&rsquo;s names and the quotes are from NewGlobe.
        </p>
      </div>

      <CaseStudyFooter />
      <ScrollToTopButton />
    </main>
  );
}
