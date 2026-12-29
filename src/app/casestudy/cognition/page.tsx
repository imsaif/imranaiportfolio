'use client';

import { Pull, Readers, Section, Steps } from './sections';
import { DeviceRow, StagedEmbed, StagedTwoUp } from './visuals';
import CaseStudyFooter from '@/components/case-studies/CaseStudyFooter';
import ScrollToTopButton from '@/components/ui/ScrollToTopButton';

import Image from 'next/image';

import StoryVideo from './StoryVideo';

const WELCOME = [
  {
    tag: 'Before',
    when: 'January 2026',
    src: '/images/casestudy/cognition/welcome-jan-2026-crop.png',
    alt: 'January 2026: Welcome to Cognition, a paragraph about the product, and four sample prompts naming KwaraLEARN, JigawaUNITE and BayelsaPRIME',
    note: 'Explains itself in a paragraph. The prompts read like database queries.',
  },
  {
    tag: 'After',
    when: 'May 2026',
    src: '/images/casestudy/cognition/welcome-may-2026-crop.png',
    alt: 'May 2026: Hello, Tosin. Ask anything about your programmes, and three suggested questions about Jigawa',
    note: 'Greets the education leader by name and asks about their own programme.',
  },
];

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

/** Four short moments from NewGlobe's film of the unveiling, with sound. Nothing loads until played. */
function NewGlobeClips() {
  return (
    <figure className="relative left-1/2 !my-12 w-[calc(100vw-3rem)] max-w-[110rem] -translate-x-1/2">
      <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5" role="list">
        {CLIPS.map(({ src, who, role, quote }) => (
          <li key={src} className="flex flex-col">
            <video
              controls
              playsInline
              preload="none"
              poster={`/videos/casestudy/cognition/${src}.jpg`}
              className="aspect-[9/16] w-full rounded-xl bg-gray-900 object-cover"
              aria-label={`${who}: ${quote}`}
            >
              <source src={`/videos/casestudy/cognition/${src}.mp4`} type="video/mp4" />
            </video>
            <p className="!mb-0 mt-4 text-[17px] font-medium leading-[1.45] tracking-[-0.01em] text-text-primary">
              &ldquo;{quote}&rdquo;
            </p>
            <p className="!mb-0 mt-2 text-[15px] leading-[1.45] text-gray-600">
              <span className="font-medium text-text-primary">{who}</span>, {role}
            </p>
          </li>
        ))}
      </ul>
      <figcaption className="mt-6 text-sm text-gray-600">
        Footage: NewGlobe, Education World Forum, London, May 2026. Quotes transcribed from the film.
      </figcaption>
    </figure>
  );
}

/** What sits behind the chat box, set against a general AI chat. Navy panel in the aiux case study's style. */
const VERSUS: [string, string, string][] = [
  ['Answers from', 'Its training and the web', 'The programme\u2019s own data only'],
  ['Checked against', 'Nothing', 'The official record, with an 80% floor'],
  ['Who sees what', 'Whatever is pasted in', 'Only the education leader\u2019s own programme; chat history is private'],
  ['A vague question', 'It guesses', 'It asks the education leader which measure they mean'],
  ['When it is wrong', 'It looks like any other answer', 'The mode is on every answer, and it can be marked'],
  ['Words it uses', 'Its own', 'The terms each programme already uses'],
];

function ChatVersus() {
  return (
    <figure className="!mb-12 !mt-10 -mx-3 !max-w-none sm:mx-0 md:!mb-16 md:!mt-12">
      <div
        className="overflow-hidden rounded-xl border border-slate-700 bg-[#162036] p-6 text-white sm:p-10 [&_p]:!mb-0"
        style={{ colorScheme: 'only light' }}
      >
        <div className="hidden grid-cols-[0.8fr_1fr_1fr] gap-6 pb-4 text-lg md:grid">
          <span />
          <span className="text-slate-300">A general AI chat</span>
          <span className="font-bold">Cognition</span>
        </div>
        <dl>
          {VERSUS.map(([row, chat, cog]) => (
            <div
              key={row}
              className="grid gap-1 border-t border-slate-600 py-4 md:grid-cols-[0.8fr_1fr_1fr] md:gap-6 md:py-5"
            >
              <dt className="text-base text-slate-300 md:text-lg">{row}</dt>
              <dd className="text-[17px] leading-snug text-slate-300 md:text-[19px]">
                <span className="text-slate-400 md:hidden">General chat: </span>
                {chat}
              </dd>
              <dd className="text-[17px] font-bold leading-snug md:text-[19px]">
                <span className="font-normal text-slate-400 md:hidden">Cognition: </span>
                {cog}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="mx-3 mt-4 text-base leading-relaxed text-gray-600 sm:mx-0">
        The same chat box, held to different rules. Each row is covered later in this case study.
      </figcaption>
    </figure>
  );
}

const META: { label: string; value: string }[] = [
  { label: 'Role', value: 'Design lead' },
  { label: 'Scope', value: 'Research, product design, design system' },
  { label: 'Timeline', value: 'Nov 2025 \u2013 May 2026' },
  { label: 'Team', value: 'Product director, solution architect, engineering leads' },
];

/**
 * Cognition: conversational AI for government education leaders at NewGlobe.
 *
 * The product is public: NewGlobe unveiled it at the Education World Forum in
 * May 2026. Screens are the design files, running on synthetic figures. The
 * partner data behind it is not mine to publish.
 */
export default function CognitionCaseStudy() {
  return (
    <main className="bg-white pb-8 pt-28 md:pt-32">
      {/* ---------- Opening ---------- */}
      <header className="mx-auto w-full max-w-[820px] px-6">
        <p className="text-sm font-medium text-gray-600">Cognition &middot; NewGlobe</p>
        <h1 className="mt-5 text-[40px] font-bold leading-[1.05] tracking-[-0.03em] text-text-primary md:text-[56px]">
          A quiet interface for asking hard questions.
        </h1>
        <p className="mt-6 text-[20px] leading-[1.6] tracking-[-0.01em] text-text-secondary md:text-[22px]">
          Conversational AI for government education leaders, the people who run a state&rsquo;s schools. It looks like
          a chat, but it answers only from the programme&rsquo;s own data and never shows one state another&rsquo;s
          numbers. Live in Bayelsa and Jigawa States, Nigeria, and unveiled by{' '}
          <a
            href="https://newglobe.education/enterprise-ai.html"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-gray-400 text-text-primary transition-colors hover:border-gray-900"
          >
            NewGlobe
          </a>{' '}
          at the{' '}
          <a
            href="https://www.theewf.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-gray-400 text-text-primary transition-colors hover:border-gray-900"
          >
            Education World Forum
          </a>{' '}
          in London, May 2026. I was design lead, working with NewGlobe&rsquo;s product and engineering leads.
        </p>
        <StoryVideo />
      </header>

      <dl className="mx-auto mt-14 grid w-full max-w-6xl grid-cols-2 gap-x-14 gap-y-10 border-t border-gray-200 px-6 pt-10 sm:grid-cols-4">
        {META.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-gray-600">{label}</dt>
            <dd className="mt-2 text-[17px] font-medium leading-[1.45] tracking-[-0.01em] text-text-primary md:text-[18px]">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      {/* ================= Part 1: The problem ================= */}

      <Section index="01" title="Data, not answers">
        <p>
          NewGlobe captured data daily across every school, and its dashboards were real and used. But a dashboard
          leaves the work to you: pick the filters, compare two views, work out what moved.
        </p>
        <p>
          Education leaders had a question, a meeting in an hour and a phone in hand. None are analysts, and none have
          time to learn a tool. NewGlobe had persona research on them; my interviews on top of it gave three readers.
        </p>
      </Section>

      <Pull cite="Field note from the commercial team">
        A minister doesn&rsquo;t want a dashboard. They want an answer they can repeat in the next room.
      </Pull>

      <Readers
        items={[
          {
            who: 'Ministry officials',
            need: 'Speak about education to cabinet, parliament and the press. Need a short, defensible answer, not a spreadsheet.',
            constraint: 'Speaks in public, not in software',
          },
          {
            who: 'Regional directors',
            need: 'Run schools at scale. Want their region compared to last term, before a 9am briefing.',
            constraint: 'Patchy connectivity',
          },
          {
            who: 'Programme leads',
            need: 'The bridge between NewGlobe and the partner government. Brief upward, intervene downward, fast.',
            constraint: 'Multi-stakeholder load',
          },
        ]}
      />

      <Section index="02" title="What we tried before a conversation">
        <p>Three other shapes came before a conversation.</p>
        <Steps
          items={[
            {
              label: 'A smarter dashboard',
              body: 'Cheapest to build, but the numbers stay somewhere you have to go and find.',
            },
            {
              label: 'A WhatsApp bot',
              body: 'It met education leaders where they were, but it put a government system inside personal WhatsApp with no clear owner.',
            },
            {
              label: 'A desktop app built around a teacher\u2019s persona',
              body: 'Installed and always running felt like being watched. We dropped it.',
            },
          ]}
        />
        <p>
          What won was a chat at a URL, behind a login on NewGlobe&rsquo;s own domain. That settled who owned it and who
          could see what.
        </p>
        <ChatVersus />
      </Section>

      {/* The opening screen four months apart, cropped to the same area at the same scale so the
          words can be read side by side. */}
      <figure className="mx-auto !my-14 grid w-full max-w-[1100px] gap-10 px-6 md:grid-cols-2 md:gap-8">
        {WELCOME.map(w => (
          <div key={w.when}>
            <p className="!mb-3 text-sm text-gray-600">
              <span className="font-medium text-gray-900">{w.tag}</span> &middot; {w.when}
            </p>
            <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <Image
                src={w.src}
                alt={w.alt}
                width={900}
                height={562}
                sizes="(max-width: 768px) 100vw, 520px"
                className="h-auto w-full"
              />
            </div>
            <p className="!mb-0 mt-3 text-[16px] leading-[1.5] text-gray-700">{w.note}</p>
          </div>
        ))}
      </figure>

      {/* ================= Part 2: The decisions ================= */}

      <Section index="03" title="Two modes, not three">
        <p>
          The solution architect proposed three effort levels: low, medium and high. Accurate, but an education leader
          has no way to judge how hard a model is working. I proposed two modes named for the question. Lite answers
          fast, for a number you can check yourself. Pro checks its own work first, for a decision you plan to act on.
          Lite was what people used.
        </p>
        <p>
          Pro shows its working, folded to one line once the answer arrives; that took three attempts. Answers read as
          prose, modelled on a well-set annual report, in each programme&rsquo;s own terms, and I wrote the voice
          guidelines.
        </p>
        <p>
          The patterns I had been recording in{' '}
          <a
            href="/casestudy/aiex"
            className="border-b border-gray-400 text-text-primary transition-colors hover:border-gray-900"
          >
            aiuxdesign.guide
          </a>
          gave the team shared names for these decisions, instead of arguing from taste.
        </p>
      </Section>

      {/* The switch itself, from the design file: each mode explains itself on hover, in terms of the job rather
          than the model. */}
      <StagedTwoUp
        variant="bare"
        size="full"
        sizes="(max-width: 640px) 100vw, 480px"
        caption="Before: the proposal was three effort levels, which describe the model and leave the education leader to guess what each one costs. Redrawn here; it was never built. After: two modes, and each says on hover what it is for. Neither mentions the model."
        items={[
          {
            src: '/images/casestudy/cognition/mode-three-levels-proposal.png',
            alt: 'A redrawn composer with an Effort control offering Low, Medium and High, and no explanation of any of them',
            label: 'Proposed: three effort levels',
            tag: 'Before',
            width: 1040,
            height: 390,
          },
          {
            src: '/images/casestudy/cognition/mode-lite-tooltip.png',
            alt: 'The Lite and Pro switch with a tooltip over Lite reading Quick answers and short summaries. Best for everyday questions.',
            label: 'Lite, on hover',
            tag: 'After',
            width: 520,
            height: 195,
          },
          {
            src: '/images/casestudy/cognition/mode-pro-tooltip.png',
            alt: 'The same switch with a tooltip over Pro reading Deeper analysis and longer responses. Best for briefs, reports, and complex questions.',
            label: 'Pro, on hover',
            tag: 'After',
            width: 520,
            height: 195,
          },
        ]}
      />

      <div className="mt-14">
        {/* The one live demo: a question in Lite, then a follow-up in Pro. */}
        <StagedEmbed
          src="/mockups/cognition/prompt-to-answer/index.html?scene=full"
          title="Cognition: a question answered in Lite, then a follow-up in Pro"
          ratio="1400 / 720"
          eager
          caption="One question answered in Lite, then a follow-up in Pro, with its working folded to one line above the answer."
        />
      </div>

      <Section index="04" title="Designing for being wrong">
        <p>
          The floor was 80% accuracy against Spotlight, the dashboard this audience treats as the record. At 80%, one
          answer in five could still be off, and an education leader about to repeat it to a minister needs to know when
          to check. So every answer shows its mode and can be marked useful or not.
        </p>
        <p>
          It answers from programme data only, and declines anything else in one line. The harder case is a fair
          question it cannot answer well:
        </p>
        <Steps
          items={[
            {
              label: 'No data for the question',
              body: 'It says what it checked. An empty result is never shown as a zero.',
            },
            {
              label: 'A question it cannot answer',
              body: 'It explains why, and how to narrow the question.',
            },
            {
              label: 'Data outside the user\u2019s programme',
              body: 'It names the programmes the user has, and never hints that a figure is withheld.',
            },
            {
              label: 'Something goes wrong on our side',
              body: 'It says so and offers to retry.',
            },
          ]}
        />
        <p>
          Assessment and teacher observation data were switched off before launch because they were not yet accurate. A
          narrower product beat a confident wrong answer about a child&rsquo;s learning.
        </p>
        <p>A vague question gets a question back: &ldquo;worst performing&rdquo; can mean five things.</p>
      </Section>

      {/* A real session from the running build, cropped above the answer. Everything below this point names
          real schools, so it stays out. */}
      <StagedTwoUp
        variant="bare"
        stacked
        sizes="(max-width: 1024px) 100vw, 1024px"
        caption="From the running build: it asks which measure before ranking schools. The answer is cropped because it names real schools."
        items={[
          {
            src: '/images/casestudy/cognition/clarifying-question.png',
            alt: 'The question show me the worst performing school in the last term, answered with a clarifying question listing five measures: lesson completion, teacher attendance, pupils present, teacher coverage and school leader present',
            label: 'A clarifying question before an answer',
            width: 1560,
            height: 500,
          },
        ]}
      />

      {/* ================= Part 3: How it was made ================= */}

      <Section index="05" title="How it was made">
        <p>
          A front-end engineer built it, with the engineering leads and the solution architect. I sat in the daily
          stand-up and reviewed each day&rsquo;s build, and what I found went in as tickets. The handover was tokens:
          colour, type and spacing in Figma, and a working prototype in Figma Make on the same tokens.
        </p>
        <p>
          About 25 people inside NewGlobe tested the first release: 10 asking real questions and 15 checking answers
          against Spotlight. We met weekly, and fixes went into the next build. Testing removed the programme selector I
          had designed, made logout always visible, and replaced the sun-and-moon icon with the words Light and Dark.
        </p>
        <p>
          Engineering started dark-first, in brand colours. I argued it would fail contrast, and white became primary.
          When a blue theme was requested, I measured NewGlobe&rsquo;s blue against WCAG 2.1 AA first: text passed, but
          chips, inputs and most chart colours failed. The team dropped blue.
        </p>
        <p>
          Education leaders work from Android tablets, so Cognition installs as a web app, from 360 pixels up to tablet.
          Voice lands as editable text instead of sending, because a misheard question gets a confident answer about the
          wrong district.
        </p>
      </Section>

      <DeviceRow
        groups={[
          {
            frame: 'none',
            caption: 'Installed from the browser, on the home screen, and the sidebar as a drawer below tablet width.',
            items: [
              {
                src: '/images/casestudy/cognition/tablet-install-prompt.png',
                alt: 'Cognition on a tablet in portrait, with an Install Cognition prompt above the composer',
                label: 'Install prompt',
                width: 1200,
                height: 1848,
              },
              {
                src: '/images/casestudy/cognition/tablet-installed.png',
                alt: 'A tablet home screen with Cognition installed alongside the built-in apps',
                label: 'Installed',
                width: 1200,
                height: 1848,
              },
              {
                src: '/images/casestudy/cognition/tablet-drawer.png',
                alt: 'The sidebar opened as a full-height drawer with new chat, history, theme and logout',
                label: 'Sidebar as a drawer',
                width: 1200,
                height: 1848,
              },
            ],
          },
          {
            frame: 'device',
            caption:
              'Every screen was drawn from a 360-pixel budget Android phone up to an iPad. On iPad the install hint reads Share, then Add to Home Screen, because iOS has no install button.',
            items: [
              {
                src: '/images/casestudy/cognition/screen-360.png',
                alt: 'The opening screen at 360 by 800, a budget Android phone',
                label: '360 × 800 budget Android',
                width: 360,
                height: 800,
              },
              {
                src: '/images/casestudy/cognition/screen-600.png',
                alt: 'The opening screen at 600 by 960, a small Android tablet',
                label: '600 × 960 Android tablet',
                width: 600,
                height: 960,
              },
              {
                src: '/images/casestudy/cognition/screen-820.png',
                alt: 'The opening screen at 820 by 1180, an iPad, with an install hint above the composer',
                label: '820 × 1180 iPad',
                width: 820,
                height: 1180,
              },
            ],
          },
          {
            frame: 'device',
            caption: 'With the keyboard up, the suggestions and the composer stay visible.',
            items: [
              {
                src: '/images/casestudy/cognition/phone-typing.png',
                alt: 'The opening screen on a phone with the keyboard open and a question typed into the composer',
                label: 'Phone, typing',
                width: 366,
                height: 813,
              },
            ],
          },
        ]}
      />

      {/* ================= Part 4: The outcome ================= */}

      <Pull cite="Hon. Gentle Emelah, Commissioner for Education, Bayelsa State, quoted by NewGlobe">
        This is more powerful than the dashboard. I am talking to my education system.
      </Pull>

      <Section index="06" title="Unveiled in London">
        <p>
          Cognition was unveiled at the{' '}
          <a
            href="https://newglobe.education/enterprise-ai.html#unveiling"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-gray-400 text-gray-900 transition-colors hover:border-gray-900"
          >
            Education World Forum
          </a>{' '}
          in London in May 2026. NewGlobe presented it as &ldquo;Education Ministry Superintelligence&rdquo;, one of
          seven tools in its Enterprise AI suite, and ministers queried live systems.
        </p>
        <NewGlobeClips />
      </Section>

      <div className="mx-auto w-full max-w-[820px] px-6 pb-8">
        <p className="border-t border-gray-200 pt-8 text-base leading-relaxed text-gray-600">
          Most screens are design files running on synthetic figures. Three are build captures, cropped so no school or
          person is named. NewGlobe&rsquo;s names and the Commissioner&rsquo;s words are quoted from NewGlobe.
        </p>
      </div>

      <CaseStudyFooter />
      <ScrollToTopButton />
    </main>
  );
}
