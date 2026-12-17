'use client';

import { Pull, Readers, Section, Shipped, Steps } from './sections';
import { FileWindow, StagedEmbed, StagedTwoUp } from './visuals';
import CaseStudyFooter from '@/components/case-studies/CaseStudyFooter';
import ScrollToTopButton from '@/components/ui/ScrollToTopButton';

const META: { label: string; value: string }[] = [
  { label: 'Role', value: 'Design lead' },
  { label: 'Scope', value: 'Research, product design, design system' },
  { label: 'Timeline', value: 'Nov 2025 \u2013 May 2026' },
  { label: 'Team', value: 'Product director, solution architect, engineers' },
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
          Conversational AI for officials who run a national education programme and answer to ministers for it. In
          Bayelsa State, Nigeria, it reports on 222 schools and 41,000 pupils.{' '}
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
          in London, to applause from education ministers of more than 100 nations. I led the design from problem
          framing to the shipped interface.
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

      {/* History, from the design file: it belongs to the person who asked. */}
      <StagedTwoUp
        variant="bare"
        size="narrow"
        sizes="(max-width: 640px) 100vw, 360px"
        caption="History belongs to the person who asked. Each conversation can be renamed, starred or deleted from its own menu, and starred conversations sit above the rest."
        items={[
          {
            src: '/images/casestudy/cognition/history-menu.png',
            alt: 'A conversation in the history list with its menu open: Rename, Star and Delete',
            label: 'Each conversation has its own menu',
            width: 506,
            height: 508,
          },
          {
            src: '/images/casestudy/cognition/history-starred.png',
            alt: 'A Starred group above History, holding two starred conversations',
            label: 'Starred conversations sit above history',
            width: 474,
            height: 468,
          },
        ]}
      />

      <Pull>
        A conversation was not a familiar form for this audience either. It is why the opening screen leads with
        example questions instead of an empty box: the blank prompt is the part of chat they cannot use.
      </Pull>

      {/* ---------- 04 ---------- */}
      <Section index="04" title="The decision: a tool that says no">
        <p>
          The obvious build was a capable assistant that answers whatever it is asked. I argued for the opposite, and it
          became the shape of the whole product: Cognition answers about programme data and declines everything else,
          out loud, citing its scope.
        </p>
        <p>
          Refusal is usually treated as a failure state to be minimised. Here it was the feature. An assistant that
          visibly declines is one an official can put in front of a minister without rehearsing it first.
        </p>
        <Steps
          items={[
            {
              label: 'Trust',
              body: 'Officials learn the edges of the tool in one turn. No invented policy, no opinion on a rival programme, no drift into territory nobody signed off.',
            },
            {
              label: 'Procurement',
              body: 'A narrowly scoped, predictable system is far easier to put through a government IT review than a general-purpose assistant.',
            },
            {
              label: 'Composure',
              body: 'It refuses in plain language, with no apology and no hedging. An official reading the reply aloud in a meeting is not embarrassed by it.',
            },
          ]}
        />
      </Section>

      {/* The refusal, running rather than screenshotted. A still of a decline is the
          thing a sceptical reader assumes was staged. Narrower than the hero so two
          desktop frames do not read as the same picture twice. */}
      <StagedEmbed
        src="/mockups/cognition/refusal/index.html"
        title="Cognition declining an out-of-scope question"
        ratio="1400 / 760"
        size="wide"
        caption="Asked who someone is, it says what it is for, declines, and points elsewhere."
      />

      {/* ---------- 05 ---------- */}
      <Section index="05" title="When it does not know">
        <p>
          Declining a question it was never for is the easy half. The harder half is a fair question it cannot answer well, because that is the answer an official repeats to a minister.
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
      </Section>

      {/* Before and after, from the build itself. The early answer is a real UAT capture with test data; the error state is the design that replaced it. */}
      <StagedTwoUp
        variant="bare"
        stacked
        caption="An early build ran its own debugging in front of the reader: failed queries, retries and the name of the database, all inside the thought trace. The designed version says something went wrong and offers the same question again."
        items={[
          {
            src: '/images/casestudy/cognition/error-before-leak.png',
            alt: 'An early answer whose thought trace lists failed database queries and retries before the result',
            label: 'Early build: the retries shown as the answer',
            width: 1530,
            height: 330,
          },
          {
            src: '/images/casestudy/cognition/error-after-retry.png',
            alt: 'A red-outlined message reading Something went wrong on our end. Please try again, with a Retry button',
            label: 'Designed: one line and a retry',
            width: 1180,
            height: 170,
          },
        ]}
      />

      {/* The whole design file, as a window the page scrolls through. Sits mid-page as a break between the
          failure work in 05 and the language work in 06. */}
      <FileWindow
        src="/images/casestudy/cognition/figma-file-overview.png"
        alt="The Cognition design file zoomed out: rows of desktop screens, mobile and tablet sets with notes beside them, and icon rounds"
        caption="The design file zoomed out. About 120 screens: every desktop state, each device size with its notes alongside, and the rounds of the icon."
        width={1472}
        height={1592}
      />

      {/* ---------- 06 ---------- */}
      <Section index="06" title="What a good answer looks like">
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
      <Section index="07" title="The second decision: two modes, not three">
        <p>
          The solution architect&rsquo;s model was three modes: fast, medium and deep. It described the system accurately and told an official nothing, because they have no way to judge how hard a model is working.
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
      <Section index="08" title="Getting it used">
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

      {/* These three exports carry their own tablet bodies, so they sit straight on
          the stage. A white card behind them would be a frame around a frame. All
          three are the same size, so nothing needs forcing to make the row align. */}
      <StagedTwoUp
        variant="bare"
        outline={false}
        size="full"
        sizes="(max-width: 640px) 100vw, 340px"
        caption="The whole reason it is a PWA. These officials work from Android tablets, where an app means an icon on the home screen rather than a URL in a browser. Below tablet width the sidebar stops being a rail and becomes a drawer."
        items={[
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
        ]}
      />

      {/* The same opening screen drawn at three of the sizes it was designed for. The Figma annotations beside each set the rules: 48dp minimum targets, 52 to 56dp on primary actions at the larger sizes for arm's-length use. */}
      <StagedTwoUp
        variant="bare"
        size="full"
        sizes="(max-width: 640px) 100vw, 340px"
        caption="Every screen was drawn from a 360 pixel budget Android phone up to an iPad, with notes beside each size. Tablets get larger touch targets than phones because they are used at arm's length, and the install hint on iPad reads Share, then Add to Home Screen, because iOS has no install button."
        items={[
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
        ]}
      />

      {/* Two of the smaller sizes in use: typing on a phone, and the install prompt on a tablet. */}
      <StagedTwoUp
        variant="bare"
        size="inset"
        sizes="(max-width: 640px) 100vw, 400px"
        aspect="1038 / 1662"
        caption="On a phone, a question typed with the keyboard up: the suggestions and the composer stay above it. On a tablet, the install prompt sits above the composer instead of covering the conversation."
        items={[
          {
            src: '/images/casestudy/cognition/phone-typing.png',
            alt: 'The opening screen on a phone with the keyboard open and a question typed into the composer',
            label: 'Phone, typing',
            width: 732,
            height: 1626,
          },
          {
            src: '/images/casestudy/cognition/tablet-install.png',
            alt: 'The opening screen on a tablet with an Install Cognition prompt above the composer',
            label: 'Tablet, install prompt',
            width: 1038,
            height: 1662,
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
      <Section index="09" title="Where the research ran out">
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
        size="inset"
        aspect="167 / 144"
        sizes="(max-width: 640px) 100vw, 380px"
        caption="The whole finding, in one corner. Sign out moved out of a menu and onto the sidebar, and the theme switch stopped being a moon and started saying which theme you are in."
        items={[
          {
            src: '/images/casestudy/cognition/sidebar-footer-before.png',
            alt: 'The old sidebar footer: an account name and a small moon icon, with no sign out',
            label: 'Before: a moon, and no way out',
            width: 167,
            height: 144,
          },
          {
            src: '/images/casestudy/cognition/sidebar-footer-after.png',
            alt: 'The same corner after: a theme control labelled Light and Dark, and a labelled Logout row',
            label: 'After: both spelled out',
            width: 262,
            height: 226,
          },
        ]}
      />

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
              label: 'Dark mode, argued down',
              body: 'The proposal was a dark theme built from NewGlobe\u2019s brand colours. I argued it would fail on contrast before it reached anyone, and we shipped a conventional dark theme instead. Every screen was redrawn for it.',
            },
          ]}
        />
        <p>
          The same weeks produced the smaller fixes: the feedback control itself, and tooltips for people meeting these options for the first time. Starring and renaming a conversation came out of the loop too, designed and not built before I left.
        </p>
      </Section>

      {/* The feedback control, from the design file at full size. */}
      <StagedTwoUp
        variant="bare"
        size="inset"
        sizes="(max-width: 640px) 100vw, 420px"
        caption="The feedback control that carried the first release. Hovering names it, so nobody has to guess what a thumb means, and a marked answer stays marked so the reviewer can see what they already flagged."
        items={[
          {
            src: '/images/casestudy/cognition/feedback-good-hover.png',
            alt: 'Under an answer, the thumbs-up control with a Good response label above it',
            label: 'Hover: the control says what it does',
            width: 596,
            height: 296,
          },
          {
            src: '/images/casestudy/cognition/feedback-bad-marked.png',
            alt: 'The thumbs-down filled in red, with a Bad response label above it',
            label: 'Marked: the flag stays visible',
            width: 596,
            height: 296,
          },
        ]}
      />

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
          in London in May 2026, the largest annual gathering of education ministers in the world, as part of
          NewGlobe&rsquo;s enterprise AI suite. Their announcement page carries the film of the unveiling.
        </p>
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
          Every figure in these screens is synthetic, and the screens are the design files rather than a running
          build. The partner data behind them is not mine to publish.
        </p>
      </div>

      <CaseStudyFooter />
      <ScrollToTopButton />
    </main>
  );
}
