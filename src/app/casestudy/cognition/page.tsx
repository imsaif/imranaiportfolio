'use client';

import { Pull, Readers, Section, Shipped, Steps } from './sections';
import { DeviceStrip, FileWindow, StagedEmbed, StagedTwoUp } from './visuals';
import CaseStudyFooter from '@/components/case-studies/CaseStudyFooter';
import ScrollToTopButton from '@/components/ui/ScrollToTopButton';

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
            <th scope="col" className="px-4 py-3 font-medium">On #1F3B90</th>
            <th scope="col" className="px-4 py-3 font-medium">Contrast</th>
            <th scope="col" className="px-4 py-3 font-medium">AA</th>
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
    quote: 'I interact with Cognition, and Cognition gives me what I need in a split second. For me, it\u2019s a great leap educationally.',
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
            <p className="!mb-0 mt-4 text-[17px] font-medium leading-[1.45] tracking-[-0.01em] text-text-primary">&ldquo;{quote}&rdquo;</p>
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
          Conversational AI for officials who run a national education programme and answer to ministers for it. It is
          live in Bayelsa and Jigawa States, Nigeria.{' '}
          <a
            href="https://newglobe.education/enterprise-ai.html"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-gray-400 text-text-primary transition-colors hover:border-gray-900"
          >
            NewGlobe
          </a>{' '}
          unveiled it at the{' '}
          <a
            href="https://www.theewf.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-gray-400 text-text-primary transition-colors hover:border-gray-900"
          >
            Education World Forum
          </a>{' '}
          in London in May 2026, in front of some 150 ministers of education from more than 100 nations. I led the design from problem
          framing to the shipped interface, working with NewGlobe&rsquo;s product director, solution architect and
          engineering leads.
        </p>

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
          caption="The opening screen. Three example questions do the work an empty text box cannot. Cognition was designed for NewGlobe first, with programme branding applied on top: the same product, themed per state. These are the NewGlobe base screens."
        />
      </div>

      {/* ---------- 01 ---------- */}
      <Section index="01" title="Data, not answers">
        <p>
          NewGlobe held one of the richest education datasets anywhere, captured daily across every school, and the dashboards on top of it were real and used. They answered a different question. A dashboard leaves the interpretation to you: pick the filters, cross-reference two views, work out which district moved and why. That is analyst work, and this audience has no time for it.
        </p>
        <p>
          They had a specific question, a meeting in an hour and a phone in hand. The gap was never access to the data. It was the distance between a chart and a sentence they could say out loud.
        </p>
      </Section>

      <Pull cite="Field note from the commercial team">
        A minister doesn&rsquo;t want a dashboard. They want an answer they can repeat in the next room.
      </Pull>

      {/* ---------- 02 ---------- */}
      <Section index="02" title="Three readers, one accountability">
        <p>
          Every decision traced back to who was holding the phone: senior people in their forties and fifties whose expertise is education policy, not software. All three groups answer upward, none are analysts, and none have time to learn a tool. The unfamiliarity sits with the tool, not with them.
        </p>
        <p>
          NewGlobe already held extensive persona research on this audience, and I ran a further round of interviews on top of it. The three below came out of that work, so the shape of the product was settled before anything was built.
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
        <p>
          A conversation was not the obvious answer. Three other shapes were explored before it.
        </p>
        <Steps
          items={[
            {
              label: 'A smarter dashboard',
              body: 'The cheapest to build, and it kept the original problem: the numbers are still somewhere you have to go and find. A minister does not apply filters, and should not have to.',
            },
            {
              label: 'A WhatsApp bot',
              body: 'It met officials where they already were, phone in hand. It also put a government system inside a teacher\u2019s personal WhatsApp, and neither the privacy exposure nor who owned that thread had a good answer.',
            },
            {
              label: 'A desktop app built around a teacher\u2019s persona',
              body: 'The closest to a product with a personality. It ran into a reasonable fear that anything installed and always running was NewGlobe, or the government, watching. We dropped the shape rather than argue with the suspicion.',
            },
          ]}
        />
        <p>
          What won was a chat at a URL. It sits behind a login on NewGlobe&rsquo;s own domain, carrying NewGlobe&rsquo;s
          identity, which answers the ownership and surveillance questions the other three shapes could not.
        </p>
        <p>
          That login carries the access rules. A user cannot retrieve data for a programme they are not cleared for, under any phrasing, and asking sideways returns a refusal that names the programmes they do have. No official sees another state&rsquo;s numbers, or a control hinting they might. Chat history belongs to the individual, so nobody browses a colleague&rsquo;s questions.
        </p>
      </Section>

      <Pull>
        A conversation was not a familiar form for this audience either. It is why the opening screen leads with
        example questions instead of an empty box: the blank prompt is the part of chat they cannot use.
      </Pull>

      {/* The opening screen four months apart, both from the build. January explains the product and offers
          prompts written like database queries; May greets the official and asks about their own programme. */}
      <StagedTwoUp
        variant="bare"
        size="full"
        caption="The opening screen, four months apart. In January it explained itself in a paragraph and offered four prompts that read like database queries, across three programmes. By May it greets the official by name, offers three questions about their own programme, and puts the Lite and Pro switch in the composer."
        items={[
          {
            src: '/images/casestudy/cognition/welcome-jan-2026.png',
            alt: 'January 2026: Welcome to Cognition, a paragraph about the product, and four sample prompts naming KwaraLEARN, JigawaUNITE and BayelsaPRIME',
            label: 'January 2026',
            tag: 'Before',
            width: 1326,
            height: 752,
          },
          {
            src: '/images/casestudy/cognition/welcome-may-2026.png',
            alt: 'May 2026: Hello, John. Ask anything about your programmes, three suggested questions about Jigawa, and a Lite and Pro switch in the composer',
            label: 'May 2026',
            tag: 'After',
            width: 1570,
            height: 752,
          },
        ]}
      />

      {/* ---------- 05 ---------- */}
      <Section index="04" title="When it does not know">
        <p>
          Leadership scoped Cognition to programme data, so it declines anything else in one plain line and points elsewhere. My part was the wording: no apology, no hedging, nothing an official would be embarrassed to read aloud. That is the easy half. The harder half is a fair question it cannot answer well, because that is the answer an official repeats to a minister.
        </p>
        <p>
          Cognition does not search the open internet, speculate or fabricate. Every answer comes from authorised programme data, and where there is none, it says so. Internet access was left out of the release for exactly this reason.
        </p>
        <Steps
          items={[
            {
              label: 'No data for the question',
              body: 'It says what it checked and what it did not find, and it does not present an empty result as a meaningful zero. A period with no data is not a term where nothing happened.',
            },
            {
              label: 'A question it cannot answer',
              body: 'A plain explanation of why, and a suggestion for rephrasing or narrowing. No fabrication, and no half-answer that leaves the reader to work out which part to trust.',
            },
            {
              label: 'Data outside the user\u2019s programme',
              body: 'It declines and names the programmes the user does have. It never returns partial data, and never implies a figure exists but is being withheld.',
            },
            {
              label: 'Something goes wrong on our side',
              body: 'It says so and offers a retry on the same question. Errors do not arrive dressed as answers.',
            },
          ]}
        />
        <p>
          The sharpest version was carrying less. Assessment and teacher observation data existed, but had not been prepared well enough to answer accurately, and assessment is the highest-stakes thing this audience asks about. Both were switched off before launch. A narrower product was cheaper than a confident wrong answer about a child&rsquo;s learning.
        </p>
        <p>
          A vague question gets a question back. &ldquo;Worst performing&rdquo; could mean five different things, so rather than pick one and answer confidently, Cognition names the measures it has and asks which one is meant.
        </p>
      </Section>

      {/* A real session from the running build, cropped above the answer. Everything below this point names
          real schools, so it stays out. */}
      <StagedTwoUp
        variant="bare"
        stacked
        sizes="(max-width: 1024px) 100vw, 1024px"
        caption="From the running build. Asked for the worst performing school, it asks which measure first and lists the five it can rank by. The answer that followed is cropped away because it names real schools."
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
        caption="An early build ran its own debugging in front of the reader: failed queries, retries and the name of the database, all inside the thought trace. The designed version says something went wrong and offers the same question again."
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

      {/* The whole design file, as a window the page scrolls through. Sits mid-page as a break between the
          failure work in 05 and the language work in 06. */}
      <FileWindow
        src="/images/casestudy/cognition/figma-file-clean.png"
        alt="The Cognition design file zoomed out: rows of desktop screens, mobile and tablet sets with notes beside them, and icon rounds"
        caption="The design file zoomed out. About 120 screens: every desktop state, each device size with its notes alongside, and the rounds of the icon."
        width={1304}
        height={1480}
      />

      {/* ---------- 06 ---------- */}
      <Section index="05" title="What a good answer looks like">
        <p>
          Answers are set as prose at a comfortable measure: a chart for a trend, a table for genuinely tabular content, and a sentence after either saying what it means. No chat bubbles, gradients or chrome signalling &ldquo;AI&rdquo;. The register borrows from a well-set annual report, the document this audience already trusts.
        </p>
        <p>
          The voice was mine to set. I read what good practice looked like for assistants of this kind and wrote the guidelines the answers are held to: what it calls things, how much it hedges, how it declines, and how long it runs.
        </p>
        <p>
          What it calls things changes by programme. Streams in one are arms in another, pupils in one are students in another, and head teacher, head master and school leader name a single role. Cognition maps what you type to a canonical term before it reaches the data, then answers in your own programme&rsquo;s vocabulary. Without that, everyone outside the programme that set the terms would translate twice: once to ask, and again to read the answer.
        </p>
      </Section>

      {/* No visual here on purpose. This section is about language: register, who
          owned the voice, and the vocabulary mapping. A screenshot of an answer
          evidences none of that, the hero already plays one, and section 07 shows
          the table. The rest between two running demos is worth having. */}

      {/* ---------- 06 ---------- */}
      <Section index="06" title="The decision: two modes, not three">
        <p>
          The solution architect&rsquo;s model was three effort levels: low, medium and high. It described the system accurately and told an official nothing, because they have no way to judge how hard a model is working.
        </p>
        <p>
          I argued for two, named for the question rather than the machine, and sat down with the product director and the solution architect until we agreed. The difference is whether the answer is checked before anyone sees it. Lite returns what it generates, which suits the arithmetic most officials ask for. Pro takes a further pass to verify it first. We designed against 30 seconds for Lite and 60 to 90 for Pro. Lite is for a question you can sanity-check yourself; Pro is for one you intend to act on.
        </p>
        <p>
          The system picks the mode itself, and we instrumented the switch to see which one people used. Lite was the default in practice.
        </p>
        <p>
          Every answer carries the mode that produced it. Pro shows its working: what was compared, against which baseline, and the step where it checks itself. How much of that to show, and when, took three attempts.
        </p>
        <p>
          None of this started from a blank page. Alongside my job I had been recording AI interface patterns in{' '}
          <a
            href="/casestudy/aiex"
            className="border-b border-gray-400 text-text-primary transition-colors hover:border-gray-900"
          >
            aiuxdesign.guide
          </a>
          , and I brought them into Cognition: how an assistant shows its working, how it declines, how it says what it
          is unsure of. They gave the team shared names for decisions that are otherwise argued from taste.
        </p>
        <Steps
          items={[
            {
              label: 'Two separate boxes',
              body: 'A thinking indicator above a list of steps. Accurate, and visually noisy: two containers competing before the answer had even arrived.',
            },
            {
              label: 'One merged box',
              body: 'Collapsed into a single panel showing the active step and a live timer. Better, but it sat open after completion and pushed the answer down the page.',
            },
            {
              label: 'Collapse on completion',
              body: 'It now folds itself away shortly after finishing, leaving one quiet line: how long it thought, and how many steps. The steps persist on the message, so anyone who wants the working can reopen it.',
            },
          ]}
        />
      </Section>

      {/* The switch itself, from the design file: each mode explains itself on hover, in terms of the job rather
          than the model. */}
      <StagedTwoUp
        variant="bare"
        sizes="(max-width: 640px) 100vw, 480px"
        caption="The switch sits in the composer, and each side says what it is for when you hover it. Lite is for quick answers and everyday questions. Pro is for briefs, reports and anything complex. Neither label mentions the model."
        items={[
          {
            src: '/images/casestudy/cognition/mode-lite-tooltip.png',
            alt: 'The Lite and Pro switch with a tooltip over Lite reading Quick answers and short summaries. Best for everyday questions.',
            label: 'Lite',
            width: 520,
            height: 195,
          },
          {
            src: '/images/casestudy/cognition/mode-pro-tooltip.png',
            alt: 'The same switch with a tooltip over Pro reading Deeper analysis and longer responses. Best for briefs, reports, and complex questions.',
            label: 'Pro',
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
        caption="Pro, once it has finished. The working is folded to a single line saying how long it thought and how many steps, above the comparison it was asked for."
      />

      {/* The wait in Pro, frame by frame from the design file. */}
      <StagedTwoUp
        variant="frame"
        size="wide"
        sizes="(max-width: 640px) 100vw, 340px"
        caption="Pro takes longer, so the wait was designed in steps. For the first second it only says it is reading the question. By seven it lists the steps it is working through, and by ten the reasoning is open for anyone who wants it. It folds away once the answer lands."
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
        caption="While an answer is being worked on, send turns into stop, so a long answer to the wrong question can be cut short. The mode it is running in stays visible beside it."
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
      <Section index="07" title="Getting it used">
        <p>
          The officials work from Android tablets, where an app is an icon on the home screen rather than a URL, so Cognition ships as an installable PWA.
        </p>
        <p>
          NewGlobe already ran a PWA for Spotlight, its dashboard product, so Cognition took the same shell. The work was everything around it: 15 icon sizes, splash screens held to a 3.0-second cold start and a 1.8-second warm start, breakpoints from 360 pixels to tablet, and a sidebar that becomes a drawer below 1024. It still needs a connection.
        </p>
        <p>
          Voice lands in the composer as editable text instead of sending straight away. Speech recognition is trained mostly on other accents, and a misheard question returns a confident answer about a district nobody asked about. Showing the transcript first puts the correction in the user&rsquo;s hands.
        </p>
        <p>
          An in-product tour would have cost time we did not have, for an audience unlikely to follow one. So we taught it outside the product: Marketing ran live online training on what Cognition is, what it is not and what to ask it. I made the material they taught from.
        </p>
        <p>
          The scope decision made that possible. A tool defined as much by what it declines as by what it answers can be taught in one session, because the boundary is the lesson.
        </p>
      </Section>

      {/* One pinned strip for every device screen. The page holds while the row
          scrolls sideways, and the caption follows whichever set is in view. The
          PWA tablet exports draw their own bodies; the rest get a drawn bezel. */}
      <DeviceStrip
        groups={[
          {
            frame: 'none',
            caption:
              "The whole reason it is a PWA. These officials work from Android tablets, where an app means an icon on the home screen rather than a URL in a browser. Below tablet width the sidebar stops being a rail and becomes a drawer.",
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
              "Every screen was drawn from a 360 pixel budget Android phone up to an iPad, with notes beside each size. Tablets get larger touch targets than phones because they are used at arm's length, and the install hint on iPad reads Share, then Add to Home Screen, because iOS has no install button.",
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
              "On a phone, a question typed with the keyboard up: the suggestions and the composer stay above it. On a tablet, the install prompt sits above the composer instead of covering the conversation.",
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
        caption="Speech lands in the composer as text the official can correct. The keyboard is up and nothing has been sent yet, which is the whole point: a mis-heard question gets fixed before it becomes an answer about the wrong district."
      />

      {/* This block is making a point about a state change, which two still frames
          make the reader reconstruct. It runs instead. Kept wide and short, the
          shape of the crops it replaces. */}
      <StagedEmbed
        src="/mockups/cognition/send-state/index.html"
        title="Cognition: the send button stays disabled until there is text to check"
        ratio="1260 / 150"
        size="full"
        caption="Closer in. While it is listening the send button is disabled, so the only thing the official can do is finish speaking and read back what was heard. It only becomes available once there is text to check."
      />

      {/* ---------- 08 ---------- */}
      <Section index="08" title="Where the research ran out">
        <p>
          The persona research, and the interviews I ran on top of it, said these officials would not meet a blank chat box halfway. I proposed leading with example questions, and the team agreed. That call held.
        </p>
        <p>
          What the research missed was more ordinary. An early version put logout behind a click, as most interfaces do. Watching officials use it, nobody found it: their habits formed when logout was always on screen. It is permanently visible now.
        </p>
        <p>
          Two neighbouring controls had the same problem. The sun-and-moon theme switch meant nothing here, so it became the words Light and Dark under a heading that says Theme, and the control that collapses the sidebar was made explicit alongside them.
        </p>
        <p>
          The parts I had reasoned about hardest held. What broke was the conventional furniture around them.
        </p>
      </Section>

      {/* Cropped to the corner where the changes are, at the same slice of the
          screen in each, rather than two full screens where the difference is a
          few pixels the reader has to hunt for. */}
      <StagedTwoUp
        variant="bare"
        size="narrow"
        sizes="(max-width: 640px) 100vw, 280px"
        caption="The whole finding, in one corner. Sign out moved out of a menu and onto the sidebar, and the theme switch stopped being a moon and started saying which theme you are in."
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

      <Section index="09" title="Building it with engineering">
        <p>
          I did not write the front end. The team had a front-end engineer, engineering leads and the solution
          architect, and my job was to leave them as little as possible to interpret.
        </p>
        <p>
          I sat in the engineering stand-up every day and reviewed each day&rsquo;s build. What I
          found went in as tickets, not chat messages, so nothing depended on someone remembering a conversation.
        </p>
        <p>
          The handover was a system rather than a set of pictures. Colour, type and spacing lived as tokens in Figma,
          with a component library built on them. I also made a Figma Make document from the same tokens: a working
          version engineers could click through and inspect instead of measuring screens. The front end took its
          values from those tokens directly, which is why light and dark share one set and contrast held in both.
        </p>
      </Section>

      {/* ---------- 10 ---------- */}
      <Section index="10" title="How accurate it had to be">
        <p>
          The floor was 80% accuracy against Spotlight, the dashboard this audience already treats as the record, with 85% as the aim. The test was whether an answer matched the number the organisation had already agreed on.
        </p>
        <p>
          The first release went to about 25 people inside NewGlobe: 10 from the executive and commercial side asking the questions they would really ask, and 15 from the technology and Cognition teams checking answers against Spotlight and filing the ones that did not match. Staff attendance took longest to reach standard. Officials followed in a staged rollout, roughly 20 per programme across Bayelsa and Jigawa states in Nigeria, and Liberia.
        </p>
        <p>
          80% means 1 answer in 5 is wrong, and the interface has to carry that honestly. Every answer shows its mode and can be marked useful or not, and nothing on screen claims more confidence than the system has earned. The feedback control was the point of that first release: without it, wrong answers arrive as screenshots in chat threads, stripped of which question, mode and session produced them.
        </p>
        <p>
          Those 25 people were also the usability test. There is no clean protocol for an interface around an answer that differs every run, so we ran a weekly loop: the group met, what they hit became tickets, and fixes went into the next build. My job was to turn that hour into design fast enough to be in it. Underneath ran a daily conversation with the solution architect and the product director about what went out next and what waited.
        </p>
        <p>
          Most of what the product became came out of those weeks. Three of the larger changes:
        </p>
        <Steps
          items={[
            {
              label: 'Search, and how history is grouped',
              body: 'Grouping history by day, week or month, and what search needed to match, were both settled by watching people fail to find something they had asked before.',
            },
            {
              label: 'The programme selector, removed',
              body: 'I had designed Cognition in every programme\u2019s brand colours, NewGlobe\u2019s included, with a selector in a modal at the start. The loop killed it. The programme now lives in the URL and each person is sent to theirs, so most users never see a control.',
            },
            {
              label: 'Dark mode, moved to second',
              body: 'Engineering had started dark-first, with a theme built from NewGlobe\u2019s brand colours. I argued it would fail on contrast before it reached anyone, and that this audience did not need a dark mode at all. White became the primary theme. Dark mode stayed as the secondary one, and every screen was redrawn for it.',
            },
          ]}
        />
        <p>
          The brand colours came back as a request for a blue theme, so I measured it before anyone drew it. Every pair below was checked against WCAG 2.1 AA on NewGlobe&rsquo;s blue, #1F3B90. Text held up. Almost everything else built from the brand family did not, and only three of the seven brand colours survived as chart lines, too alike to tell apart.
        </p>
        <ContrastAudit />
        <p>
          My proposal was one rule: if blue ships, every answer sits on a white card and the blue only owns the page around it, scoped as a third theme with its own build rather than a recolour of dark mode. The team went further and dropped blue altogether. White stayed the primary theme.
        </p>
        <p>
          The same weeks produced the smaller fixes: the feedback control itself, and tooltips for people meeting these options for the first time. Starring and renaming a conversation came out of the loop too, designed and not built before I left.
        </p>
      </Section>

      {/* The feedback control, from the design file at full size. */}
      <StagedTwoUp
        variant="bare"
        size="narrow"
        sizes="(max-width: 640px) 100vw, 320px"
        caption="The feedback control that carried the first release. Hovering names it, so nobody has to guess what a thumb means, and a marked answer stays marked so the reviewer can see what they already flagged."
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

      <Pull cite="Hon. Gentle Emelah, Commissioner for Education, Bayelsa State, quoted by NewGlobe">
        This is more powerful than the dashboard. I am talking to my education system.
      </Pull>

      <Section index="11" title="What shipped, and what did not">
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
          in London in May 2026, the largest annual gathering of education ministers in the world. NewGlobe presented
          it as &ldquo;Education Ministry Superintelligence&rdquo;, one of seven tools in its Enterprise AI for Public
          Education suite, and ministers queried live systems rather than watching a concept video. Their
          announcement page carries the film of the unveiling.
        </p>
        <NewGlobeClips />
        <p>
          At the point it was shown, the interface, the streaming, the sessions and the design system were real and
          stable, with the data layer held behind a single swap-in point. What follows is what existed then.
        </p>
        <Shipped
          built={[
            'Conversational surface with token-by-token streaming',
            'Persistent sessions with search and auto-titling',
            'Lite and Pro modes with reasoning disclosure',
            'Scope guard: out-of-scope questions decline and redirect',
            'Voice input for use between school visits',
            'Self-generating follow-up suggestions',
            'Programme isolation: a user cannot reach data they are not cleared for, under any phrasing',
            'Light and dark themes on a shared token set, WCAG AA contrast in both',
            'Published design system with an accessibility gate: keyboard reachable, screen-reader labelled, never colour alone',
          ]}
          notBuilt={[
            'Surfacing low confidence on a single answer, beyond the mode label',
            'Assessment and teacher observation data, switched off rather than answered badly',
            'Offline. It installs like an app but still needs a connection',
            'Citations on the face of an answer. Designed, not shipped',
            'Local languages. The interface is English, and speech recognition is the weaker half of that',
            'Starring and renaming a conversation, so a piece of analysis can be found again',
          ]}
        />
      </Section>

      <div className="mx-auto w-full max-w-[820px] px-6 pb-8">
        <p className="border-t border-gray-200 pt-8 text-base leading-relaxed text-gray-600">
          Most screens are the design files, running on synthetic figures. Three are captures from the build: the
          two opening screens and the clarifying question, cropped so no school or person is named. The partner
          data behind them is not mine to publish. NewGlobe&rsquo;s names and the Commissioner&rsquo;s words are
          quoted from their announcement.
        </p>
      </div>

      <CaseStudyFooter />
      <ScrollToTopButton />
    </main>
  );
}
