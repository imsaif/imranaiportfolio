'use client';

import { Pull, Readers, Section, Steps } from './sections';
import { DeviceStrip, FileWindow, StagedEmbed, StagedTwoUp } from './visuals';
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

const AUDIT: { what: string; ratio: string; pass: boolean }[] = [
  { what: 'White text on the blue', ratio: '10.06:1', pass: true },
  { what: 'Muted labels and the disclaimer', ratio: '5.16 to 6.65:1', pass: true },
  { what: 'A white answer card on the blue', ratio: '9.2 to 10.1:1', pass: true },
  { what: 'A tonal blue chip against the page', ratio: '1.28:1', pass: false },
  { what: 'A tonal blue input field', ratio: '1.13:1', pass: false },
  { what: 'NewGlobe\u2019s standard logo ink', ratio: '1.00:1', pass: false },
  { what: 'Orange as a chart line', ratio: '2.99:1', pass: false },
  { what: 'Table header bands and zebra rows', ratio: 'about 1.2:1', pass: false },
];

/** The blue-theme contrast audit, as measured. Thresholds: 4.5:1 text, 3:1 large text and graphics. */
function ContrastAudit() {
  return (
    <div className="!my-8 overflow-hidden rounded-xl border border-gray-200">
      <table className="w-full border-collapse text-left text-[15px] leading-[1.45]">
        <caption className="sr-only">Contrast on NewGlobe blue, #1F3B90, against WCAG 2.1 AA</caption>
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50 text-sm text-gray-600">
            <th scope="col" className="px-4 py-3 font-medium">
              On #1F3B90
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Contrast
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              AA
            </th>
          </tr>
        </thead>
        <tbody>
          {AUDIT.map(({ what, ratio, pass }) => (
            <tr key={what} className="border-b border-gray-100 last:border-0">
              <td className="px-4 py-3 text-text-primary">{what}</td>
              <td className="px-4 py-3 tabular-nums text-text-primary">{ratio}</td>
              <td className={`px-4 py-3 font-medium ${pass ? 'text-text-primary' : 'text-[#b91c1c]'}`}>
                {pass ? 'Pass' : 'Fail'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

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

      <div className="mt-14">
        {/* The product itself, running, rather than a picture of it. It opens on
            the welcome screen the case study goes on to describe, then plays one
            question through both modes.
            CAPTION IS THE ORIGINAL FIGURE'S. It describes the opening screen
            only, while the demo now runs past it. Imran to revise. */}
        <StagedEmbed
          src="/mockups/cognition/prompt-to-answer/index.html?scene=lite"
          title="Cognition: a question picked from the opening screen, answered in Lite"
          ratio="1400 / 720"
          eager
          caption="The opening screen. Three example questions do the work an empty text box cannot. Designed for NewGlobe first, then themed per state."
        />
      </div>

      {/* ---------- 01 ---------- */}
      <Section index="01" title="Data, not answers">
        <p>
          NewGlobe captured data daily across every school, and its dashboards were real and used. But a dashboard
          leaves the work to you: pick the filters, compare two views, work out what moved.
        </p>
        <p>
          These officials had a question, a meeting in an hour and a phone in hand. They needed a sentence they could
          say out loud.
        </p>
      </Section>

      <Pull cite="Field note from the commercial team">
        A minister doesn&rsquo;t want a dashboard. They want an answer they can repeat in the next room.
      </Pull>

      {/* ---------- 02 ---------- */}
      <Section index="02" title="Three readers, one accountability">
        <p>
          Every decision traced back to who held the phone: senior people whose expertise is education policy. None are
          analysts, and none have time to learn a tool.
        </p>
        <p>
          NewGlobe already had persona research on this audience. I ran further interviews on top of it, and the three
          groups below came out of that.
        </p>
      </Section>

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

      {/* ---------- 03 ---------- */}
      <Section index="03" title="What we tried before a conversation">
        <p>Three other shapes came before a conversation.</p>
        <Steps
          items={[
            {
              label: 'A smarter dashboard',
              body: 'Cheapest to build, and it kept the problem: the numbers are still somewhere you have to go and find.',
            },
            {
              label: 'A WhatsApp bot',
              body: 'It met officials where they were. It also put a government system inside personal WhatsApp, and nobody could say who owned that thread.',
            },
            {
              label: 'A desktop app built around a teacher\u2019s persona',
              body: 'It ran into a fair fear that anything installed and always running meant someone was watching. We dropped it.',
            },
          ]}
        />
        <p>
          What won was a chat at a URL, behind a login on NewGlobe&rsquo;s own domain. That settled the ownership and
          surveillance questions the other three could not.
        </p>
        <ChatVersus />
        <p>
          The login also carries the access rules. Nobody can reach another programme&rsquo;s data however they phrase
          it, and chat history is private to each person.
        </p>
      </Section>

      <Pull>
        The blank prompt is the part of chat this audience cannot use, so the opening screen leads with example
        questions.
      </Pull>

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

      {/* ---------- 05 ---------- */}
      <Section index="04" title="When it does not know">
        <p>
          Cognition answers from authorised programme data only. It does not search the internet or guess, and it
          declines anything outside that scope in one plain line. The harder case is a fair question it cannot answer
          well, because that is the answer an official repeats to a minister.
        </p>
        <Steps
          items={[
            {
              label: 'No data for the question',
              body: 'It says what it checked and that it found nothing. An empty result is never shown as a zero.',
            },
            {
              label: 'A question it cannot answer',
              body: 'It explains why, and suggests how to narrow the question. No half-answers.',
            },
            {
              label: 'Data outside the user\u2019s programme',
              body: 'It names the programmes the user does have, and never hints that a figure is being withheld.',
            },
            {
              label: 'Something goes wrong on our side',
              body: 'It says so and offers to retry the same question.',
            },
          ]}
        />
        <p>
          Assessment and teacher observation data were switched off before launch. They were not ready to answer
          accurately, and assessment is what this audience asks about most. A narrower product beat a confident wrong
          answer about a child&rsquo;s learning.
        </p>
        <p>
          A vague question gets a question back. &ldquo;Worst performing&rdquo; can mean five things, so Cognition lists
          the measures and asks which one.
        </p>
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

      {/* Before and after, from the build itself. The early answer is a real UAT capture with test data; the error state is the design that replaced it. */}
      <StagedTwoUp
        variant="bare"
        size="full"
        caption="An early build showed its own debugging as the answer: failed queries, retries, the database name. The designed version says something went wrong and offers a retry."
        items={[
          {
            src: '/images/casestudy/cognition/error-before-leak.png',
            alt: 'An early answer whose thought trace lists failed database queries and retries before the result',
            label: 'Early build: the retries shown as the answer',
            tag: 'Before',
            width: 1530,
            height: 330,
          },
          {
            src: '/images/casestudy/cognition/error-after-retry.png',
            alt: 'A red-outlined message reading Something went wrong on our end. Please try again, with a Retry button',
            label: 'Designed: one line and a retry',
            tag: 'After',
            width: 1180,
            height: 170,
          },
        ]}
      />

      <Pull cite="Hon. Gentle Emelah, Commissioner for Education, Bayelsa State, quoted by NewGlobe">
        This is more powerful than the dashboard. I am talking to my education system.
      </Pull>

      <Section index="05" title="Unveiled in London">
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

      {/* The whole design file, as a window the page scrolls through. Sits mid-page as a break between the
          failure work in 05 and the language work in 06. */}
      <FileWindow
        src="/images/casestudy/cognition/figma-file-clean.png"
        alt="The Cognition design file zoomed out: rows of desktop screens, mobile and tablet sets with notes beside them, and icon rounds"
        caption="The design file: about 120 screens, every state and device size, with notes beside each."
        width={1304}
        height={1480}
      />

      {/* One pinned strip for every device screen. The page holds while the row
          scrolls sideways, and the caption follows whichever set is in view. The
          PWA tablet exports draw their own bodies; the rest get a drawn bezel. */}
      <DeviceStrip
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
            caption:
              'With the keyboard up, the suggestions and the composer stay visible. On a tablet, the install prompt sits above the composer.',
            items: [
              {
                src: '/images/casestudy/cognition/phone-typing.png',
                alt: 'The opening screen on a phone with the keyboard open and a question typed into the composer',
                label: 'Phone, typing',
                width: 366,
                height: 813,
              },
              {
                src: '/images/casestudy/cognition/tablet-install.png',
                alt: 'The opening screen on a tablet with an Install Cognition prompt above the composer',
                label: 'Tablet, install prompt',
                width: 519,
                height: 831,
              },
            ],
          },
        ]}
      />

      {/* ---------- 06 ---------- */}
      <Section index="06" title="What a good answer looks like">
        <p>
          Answers read as prose: a chart for a trend, a table where the content is a table, and a sentence saying what
          it means. No chat bubbles or AI decoration. The model was a well-set annual report, a document this audience
          already trusts.
        </p>
        <p>
          I wrote the voice guidelines: what it calls things, how much it hedges, how it declines and how long it runs.
        </p>
        <p>
          Terms differ by programme: streams and arms, pupils and students, head teacher and school leader. Cognition
          maps what you type to one term for the data, then answers in your programme&rsquo;s words.
        </p>
      </Section>

      {/* No visual here on purpose. This section is about language: register, who
          owned the voice, and the vocabulary mapping. A screenshot of an answer
          evidences none of that, the hero already plays one, and section 07 shows
          the table. The rest between two running demos is worth having. */}

      {/* ---------- 06 ---------- */}
      <Section index="07" title="The decision: two modes, not three">
        <p>
          The solution architect proposed three effort levels: low, medium and high. Accurate, but an official has no
          way to judge how hard a model is working.
        </p>
        <p>
          I proposed two modes named for the question, and worked it through with the product director and the solution
          architect. Lite answers fast, for a number you can check yourself. Pro checks its own work first, for a
          decision you plan to act on. We designed for 30 seconds in Lite and 60 to 90 in Pro.
        </p>
        <p>Every answer shows the mode that produced it. We tracked the switch, and Lite was what people used.</p>
        <p>
          Pro shows its working: what it compared, and the step where it checks itself. How much to show took three
          attempts.
        </p>
        <p>
          I brought in the patterns I had been recording in{' '}
          <a
            href="/casestudy/aiex"
            className="border-b border-gray-400 text-text-primary transition-colors hover:border-gray-900"
          >
            aiuxdesign.guide
          </a>
          : how an assistant shows its working, declines, and says what it is unsure of. They gave the team shared names
          for decisions otherwise argued from taste.
        </p>
        <Steps
          items={[
            {
              label: 'Two separate boxes',
              body: 'A thinking indicator above a list of steps: two containers competing before the answer arrived.',
            },
            {
              label: 'One merged box',
              body: 'One panel with the active step and a timer. It stayed open afterwards and pushed the answer down.',
            },
            {
              label: 'Collapse on completion',
              body: 'It folds to one line, how long it thought and how many steps, and opens again on a tap.',
            },
          ]}
        />
      </Section>

      {/* The switch itself, from the design file: each mode explains itself on hover, in terms of the job rather
          than the model. */}
      <StagedTwoUp
        variant="bare"
        size="full"
        sizes="(max-width: 640px) 100vw, 480px"
        caption="Before: the proposal was three effort levels, which describe the model and leave the official to guess what each one costs. Redrawn here; it was never built. After: two modes, and each says on hover what it is for. Neither mentions the model."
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

      <Pull>Show the working when someone asks for it. Hide it when they don&rsquo;t.</Pull>

      {/* The Pro half, running. It opens with the Lite exchange already on screen,
          placed rather than replayed, so this is a follow-up rather than a repeat
          of the hero. */}
      <StagedEmbed
        src="/mockups/cognition/prompt-to-answer/index.html?scene=pro"
        title="Cognition in Pro: the working shown while it thinks, then folded away"
        ratio="1400 / 720"
        caption="Pro, finished: the working folded to one line above the answer."
      />

      {/* The wait in Pro, frame by frame from the design file. */}
      <StagedTwoUp
        variant="frame"
        size="wide"
        sizes="(max-width: 640px) 100vw, 340px"
        caption="Pro’s wait, in steps. First it says it is reading the question, by seven seconds it lists its steps, and by ten the reasoning is open. It folds away when the answer lands."
        items={[
          {
            src: '/images/casestudy/cognition/pro-thinking-7s.png',
            alt: 'The thinking panel open with three steps, the third still in progress',
            label: '7 seconds',
            width: 660,
            height: 340,
          },
          {
            src: '/images/casestudy/cognition/pro-thinking-10s.png',
            alt: 'The thinking panel with all three steps done and the reasoning text visible',
            label: '10 seconds',
            width: 660,
            height: 340,
          },
        ]}
      />

      {/* The composer while an answer is being worked on. */}
      <StagedTwoUp
        variant="bare"
        stacked
        sizes="(max-width: 1024px) 100vw, 1024px"
        caption="While it works, send becomes stop, so a long answer to the wrong question can be cut short."
        items={[
          {
            src: '/images/casestudy/cognition/composer-stop.png',
            alt: 'The composer with a red stop button in place of send, and Pro selected',
            label: 'Stop, while an answer is in progress',
            width: 2168,
            height: 184,
          },
        ]}
      />

      {/* ---------- 08 ---------- */}
      <Section index="08" title="Getting it used">
        <p>
          Officials work from Android tablets, where an app is an icon on the home screen. So Cognition installs as a
          web app, on the same shell as NewGlobe&rsquo;s Spotlight dashboard.
        </p>
        <p>
          The design work was around that shell: 15 icon sizes, splash screens held to a 3-second cold start, layouts
          from 360 pixels to tablet, and a sidebar that becomes a drawer. It still needs a connection.
        </p>
        <p>
          Voice lands in the composer as editable text instead of sending. Speech recognition handles these accents
          poorly, and a misheard question gets a confident answer about the wrong district.
        </p>
        <p>
          We skipped an in-product tour. Marketing ran live online training instead, from material I made, and the
          narrow scope meant one session covered it.
        </p>
      </Section>

      {/* Three versions of the home-screen icon from the design file. */}
      <StagedTwoUp
        variant="bare"
        outline={false}
        size="narrow"
        sizes="(max-width: 640px) 60vw, 220px"
        caption="Three rounds of the home-screen icon, the first thing an official sees of Cognition on a crowded tablet."
        items={[
          {
            src: '/images/casestudy/cognition/icon-v1.png',
            alt: 'App icon: a teal C with a dot on dark blue',
            label: 'Round 1',
            width: 512,
            height: 512,
          },
          {
            src: '/images/casestudy/cognition/icon-v2.png',
            alt: 'App icon: a white C with a dot on dark blue',
            label: 'Round 2',
            width: 512,
            height: 512,
          },
          {
            src: '/images/casestudy/cognition/icon-v3.png',
            alt: 'App icon: a dark blue C with a dot on white',
            label: 'Round 3',
            width: 512,
            height: 512,
          },
        ]}
      />

      {/* The voice interaction, running: the mic is tapped, speech lands in the
          composer as editable text, and nothing is sent until send is pressed.
          CAPTION IS THE ORIGINAL FIGURE'S. Imran to revise now that it moves. */}
      <StagedEmbed
        src="/mockups/cognition/voice/index.html"
        title="Cognition on a phone: asking a question by voice"
        ratio="488 / 991"
        device="phone"
        maxWidth="340px"
        caption="Speech lands as text the official can correct before anything is sent."
      />

      {/* This block is making a point about a state change, which two still frames
          make the reader reconstruct. It runs instead. Kept wide and short, the
          shape of the crops it replaces. */}
      <StagedEmbed
        src="/mockups/cognition/send-state/index.html"
        title="Cognition: the send button stays disabled until there is text to check"
        ratio="1260 / 150"
        size="full"
        caption="While it listens, send is disabled. It turns on once there is text to check."
      />

      {/* ---------- 08 ---------- */}
      <Section index="09" title="Where the research ran out">
        <p>
          The research said these officials would not meet a blank chat box halfway, so I proposed leading with example
          questions. That held.
        </p>
        <p>
          What it missed was ordinary. Logout sat behind a click, and in testing nobody found it. It is always visible
          now.
        </p>
        <p>
          The sun-and-moon theme icon meant nothing to them either, so it now says Light and Dark under the word Theme.
        </p>
      </Section>

      {/* Cropped to the corner where the changes are, at the same slice of the
          screen in each, rather than two full screens where the difference is a
          few pixels the reader has to hunt for. */}
      <StagedTwoUp
        variant="bare"
        size="narrow"
        sizes="(max-width: 640px) 100vw, 280px"
        caption="Sign out moved onto the sidebar, and the theme switch now names the theme."
        items={[
          {
            src: '/images/casestudy/cognition/sidebar-footer-before.png',
            alt: 'The old sidebar footer: an account name and a small moon icon, with no sign out',
            label: 'A moon, and no way out',
            tag: 'Before',
            width: 280,
            height: 241,
          },
          {
            src: '/images/casestudy/cognition/sidebar-footer-after.png',
            alt: 'The same corner after: a theme control labelled Light and Dark, and a labelled Logout row',
            label: 'Both spelled out',
            tag: 'After',
            width: 280,
            height: 241,
          },
        ]}
      />

      <Section index="10" title="Building it with engineering">
        <p>
          A front-end engineer built it, with the engineering leads and the solution architect. I sat in the engineering
          stand-up every day, reviewed each day&rsquo;s build, and filed what I found as tickets.
        </p>
        <p>
          I sat in the engineering stand-up every day and reviewed each day&rsquo;s build. What I found went in as
          tickets, not chat messages, so nothing depended on someone remembering a conversation.
        </p>
        <p>
          The handover was tokens. Colour, type and spacing lived in Figma with a component library on top, and I built
          a working prototype in code with Figma Make, on the same tokens, so engineers could use and inspect it. The
          front end used those tokens directly.
        </p>
      </Section>

      {/* ---------- 10 ---------- */}
      <Section index="11" title="How accurate it had to be">
        <p>
          The floor was 80% accuracy against Spotlight, the dashboard this audience treats as the record, with 85% as
          the aim.
        </p>
        <p>
          About 25 people inside NewGlobe tested the first release: 10 from the executive and commercial side asking
          real questions, and 15 from technology checking answers against Spotlight. Officials followed in a staged
          rollout, about 20 per programme.
        </p>
        <p>
          AI can get things wrong. At 80%, up to one answer in five could still be off, and an education leader about to
          repeat it to a minister needed to know when to double-check. Every answer shows its mode and can be marked
          useful or not. Without that control, wrong answers arrive as screenshots in chat, missing the question, mode
          and session behind them.
        </p>
        <p>
          The same 25 were the usability test. We met weekly, what they hit became tickets, and fixes went into the next
          build.
        </p>
        <p>Three of the larger changes:</p>
        <Steps
          items={[
            {
              label: 'Search, and how history is grouped',
              body: 'How history is grouped, and what search matches, were settled by watching people fail to find an earlier question.',
            },
            {
              label: 'The programme selector, removed',
              body: 'I had designed a programme selector in a modal at the start. Testing removed it. Each person now lands in their own programme, so most never see a control.',
            },
            {
              label: 'Dark mode, moved to second',
              body: 'Engineering started dark-first, in NewGlobe\u2019s brand colours. I argued it would fail contrast and that this audience did not need dark mode. White became primary, and dark stayed as the second theme.',
            },
          ]}
        />
        <p>
          When a blue brand theme was requested, I measured it first against WCAG 2.1 AA on NewGlobe&rsquo;s blue,
          #1F3B90. Text passed. Most of the rest failed, and only three of the seven brand colours worked as chart
          lines.
        </p>
        <ContrastAudit />
        <p>
          I proposed white answer cards on a blue page, as a separate theme. The team dropped blue instead. White stayed
          the primary theme.
        </p>
      </Section>

      {/* The feedback control, from the design file at full size. */}
      <StagedTwoUp
        variant="bare"
        size="narrow"
        sizes="(max-width: 640px) 100vw, 320px"
        caption="The feedback control. Hover names it, and a marked answer stays marked."
        items={[
          {
            src: '/images/casestudy/cognition/feedback-good-hover.png',
            alt: 'Under an answer, the thumbs-up control with a Good response label above it',
            label: 'Hover: the control says what it does',
            width: 320,
            height: 159,
          },
          {
            src: '/images/casestudy/cognition/feedback-bad-marked.png',
            alt: 'The thumbs-down filled in red, with a Bad response label above it',
            label: 'Marked: the flag stays visible',
            width: 320,
            height: 159,
          },
        ]}
      />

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
