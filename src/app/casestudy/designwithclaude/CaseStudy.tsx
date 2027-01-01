'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Fragment, ReactNode } from 'react';

import { Ask, BODY, CAP, H2, Rail, Screen, TAG, TEXT, WIDE } from '../cognition/parts';
import UsageCarousel from './UsageCarousel';
import CaseStudyFooter from '@/components/case-studies/CaseStudyFooter';
import ScrollToTopButton from '@/components/ui/ScrollToTopButton';

const IMG = '/images/casestudy/designwithclaude';
// Inline on purpose: the site's 44px minimum for links on phones pulls a line of text apart.
const LINK =
  '!inline !min-h-0 text-text-primary underline decoration-gray-400 underline-offset-4 transition-colors hover:decoration-gray-900';
const SECTION = 'mt-24 scroll-mt-24 md:mt-[120px]';

const RAIL: [string, string][] = [
  ['idea', 'The idea'],
  ['judgement', 'Judgement'],
  ['specialists', 'The specialists'],
  ['canvas', 'The paid canvas'],
  ['unverified', 'What wasn’t checked'],
  ['usage', 'Where it’s used'],
  ['versions', 'All eight versions'],
  ['close', 'Still to find out'],
];

const OUTCOME: [string, string][] = [
  ['2,880 installs', 'since it joined Claude’s plugin directory on 14 December'],
  ['1,000+ organisations', 'using it by 30 December 2026'],
  ['Designed and built', 'by me, since September 2025'],
];

const TRIED: [string, string, string][] = [
  ['Dropped', 'A design builder', 'Claude could already do the reasoning.'],
  ['Dropped', 'A paid canvas', 'It put me up against Figma and Cursor.'],
  ['Moved aside', 'A terminal audit', 'I already had one in aiuxdesign.guide.'],
];

const VERSIONS: [string, string, string][] = [
  ['September 2025', 'Specialists and a builder', '28 specialists, and a tool that built components.'],
  ['March 2026', 'Specialists only', 'The builder is gone.'],
  ['Early April 2026', 'Skills for designers', 'Now the free library on the site.'],
  ['Mid-April 2026', 'A paid canvas', 'Removed after two weeks.'],
  ['Late April 2026', 'The design auditor', 'An audit you ran in the terminal.'],
  ['May 2026', 'A senior designer', 'The site still uses this look.'],
  ['August 2026', 'A product designer', 'A new name, still in the terminal.'],
  ['December 2026', 'Inside Claude', 'Listed in Claude’s plugin directory.'],
];

type StepRow = { title: string; note: string; kind?: 'cut' | 'keep' };

const WITH_BUILDER: StepRow[] = [
  { title: 'A brief', note: '“A dashboard with dark mode”' },
  { title: 'My builder', note: 'Matched keywords, then filled in templates', kind: 'cut' },
  { title: 'Finished components', note: 'Colours, type and parts, from templates' },
];

const WITHOUT_BUILDER: StepRow[] = [
  { title: 'A brief', note: '“A dashboard with dark mode”' },
  { title: 'A written specialist', note: 'Dashboards, forms, colour, accessibility', kind: 'keep' },
  { title: 'Claude', note: 'Reads your project, reasons, then answers' },
];

function Steps({ rows }: { rows: StepRow[] }) {
  return (
    <Screen>
      <div className="flex flex-col gap-2.5 px-[18px] py-7 sm:px-9">
        {rows.map(({ title, note, kind }, i) => (
          <Fragment key={title}>
            {i > 0 ? (
              <p aria-hidden className="text-center text-[18px] leading-none text-[#5b6475]">
                &darr;
              </p>
            ) : null}
            <div
              className={`rounded-[10px] px-[18px] py-3.5 ${
                kind === 'keep'
                  ? 'border border-[#162036] bg-[#162036] text-white'
                  : kind === 'cut'
                    ? 'border-[1.5px] border-dashed border-[#8b94a5] bg-white text-[#5b6475]'
                    : 'border border-[#e2e5ea] bg-[#f5f6f8] text-text-primary'
              }`}
            >
              <p className="text-[17px] font-bold">{title}</p>
              <p className={`mt-0.5 text-[15px] leading-[1.45] ${kind === 'keep' ? 'text-[#c9d0dc]' : 'text-[#5b6475]'}`}>
                {note}
              </p>
            </div>
          </Fragment>
        ))}
      </div>
    </Screen>
  );
}

/** A real session, shortened: the question, the numbered findings, then one line set apart. */
function Session({
  ask,
  lead,
  rows,
  children,
}: {
  ask: ReactNode;
  lead: ReactNode;
  rows: [string, string?][];
  children: ReactNode;
}) {
  return (
    <Screen>
      <div className="px-[18px] pb-8 pt-7 text-[17px] leading-[1.55] text-[#1e293b] sm:px-10">
        <Ask size="md">{ask}</Ask>
        <p className="mb-3.5 mt-5">{lead}</p>
        <ol className="mt-3.5">
          {rows.map(([claim, detail], i) => (
            <li key={claim} className="flex gap-3.5 border-t border-[#e2e5ea] py-[15px]">
              <span aria-hidden className="w-3 flex-none text-[#5b6475]">
                {i + 1}
              </span>
              <span>
                <b>{claim}</b> {detail}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-1.5 rounded-[10px] border-2 border-[#162036] bg-[#f5f6f8] px-[18px] py-3.5 text-[18px]">
          {children}
        </p>
      </div>
    </Screen>
  );
}

/**
 * Design with Claude, September 2025 to now. Copy and structure follow the canvas Imran approved on
 * 30 December 2026. Figures are from his export of the plugin directory's Usage page, 14 to 27
 * December, and his screenshot of it with data through 30 December. Both conversations are real and shortened; the captions say so.
 */
export default function CaseStudy() {
  return (
    <main className="bg-white pb-8 pt-28 md:pt-32 [&_h2]:!tracking-[-0.02em] [&_h2]:[text-wrap:pretty] [&_p]:!mb-0">
      <Rail items={RAIL} />

      {/* The title is sized to hold one line from 880px up; from 1200px it runs past the text column,
          still inside the width of the pictures below. */}
      <header className={TEXT}>
        <p className="text-[17px] text-[#5b6475]">Design with Claude, 2025 to now</p>
        <h1 className="mt-4 text-[40px] font-bold leading-[1.04] tracking-[-0.02em] text-text-primary [text-wrap:pretty] md:text-[48px] min-[880px]:whitespace-nowrap min-[1200px]:text-[56px]">
          Giving Claude a designer&rsquo;s judgement
        </h1>
        <p className="mt-5 text-[20px] leading-[1.5] text-[#334155] md:text-[22px]">
          A free plugin of written design knowledge. Claude uses it to judge whether a design is heading the right way,
          and to help improve it. It&rsquo;s on its eighth version, and most of the changes along the way were things I
          removed.
        </p>
        <dl className="mt-11 grid gap-6 border-t border-[#e2e5ea] pt-7 sm:grid-cols-3 sm:gap-8">
          {OUTCOME.map(([k, v]) => (
            <div key={k}>
              <dt className="text-[24px] font-bold leading-[1.2] text-text-primary md:text-[26px]">{k}</dt>
              <dd className="mt-1 text-[15px] leading-[1.5] text-[#5b6475]">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className={`${WIDE} mt-14`}>
        <div className="grid gap-8 rounded-xl bg-[#162036] p-6 md:grid-cols-2 md:p-14">
          {(
            [
              ['v1', 'The first home page: a glowing neon terminal', 'September 2025.', 'The first home page'],
              ['v8', 'Today’s home page: A product designer inside Claude', 'December 2026.', 'The home page today'],
            ] as const
          ).map(([k, alt, when, what]) => (
            <figure key={k}>
              <Image
                src={`${IMG}/${k}.jpg`}
                alt={alt}
                width={1280}
                height={800}
                priority
                sizes="(max-width: 768px) 100vw, 528px"
                className="block aspect-[16/10] w-full rounded-[10px] object-cover object-top"
              />
              <figcaption className="mt-3.5 text-[16px] text-[#d5dae3]">
                <b>{when}</b> {what}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <section id="idea" className="mt-24 scroll-mt-24 bg-[#f5f6f8] py-20 md:mt-[120px] md:py-24">
        <div className={`${WIDE} grid items-start gap-10 md:grid-cols-2 md:gap-14`}>
          <h2 className="!mb-0 text-[28px] font-bold leading-[1.22] text-text-primary md:text-[36px]">
            The idea was for Claude to judge the direction of a design the way a designer would.
          </h2>
          <p className={BODY}>
            It started in September 2025 as 28 written design specialists and a tool that built components. I went on to
            try a library, a paid canvas and a terminal audit. Since December 2026 it has been a plugin in
            Claude&rsquo;s own directory.
          </p>
        </div>
        <div className={`${WIDE} mt-[72px]`}>
          <h3 className="text-[24px] font-bold text-text-primary">What I tried before the plugin</h3>
          <ul className="mt-[18px] grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRIED.map(([tag, t, d]) => (
              <li key={t} className="rounded-[14px] border border-[#e2e5ea] bg-white p-[22px]">
                <p className="text-[15px] text-[#5b6475]">{tag}</p>
                <p className="mt-1.5 text-[18px] font-bold text-text-primary">{t}</p>
                <p className={CAP}>{d}</p>
              </li>
            ))}
            <li className="rounded-[14px] border border-[#162036] bg-[#162036] p-[22px] text-white">
              <p className="text-[15px] text-[#c9d0dc]">Chosen</p>
              <p className="mt-1.5 text-[18px] font-bold">A plugin inside Claude</p>
              <p className="mt-3 text-[15px] leading-[1.5] text-[#c9d0dc]">
                The same specialists, added to Claude in one click.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section id="judgement" className={SECTION}>
        <div className={TEXT}>
          <H2>What that judgement looks like</H2>
          <p className={BODY}>
            In December I was fixing uneven screenshots on my Cognition case study, and the page still felt clunky. I
            asked about the layout. The information architect specialist questioned the order of the whole story,
            including a choice I had made twice.
          </p>
        </div>
        <figure className={`${TEXT} mt-12`}>
          <Session
            ask="The full page layout seems very clunky, without a proper flow and structure."
            lead={
              <>
                <b>The page has no arc.</b> That&rsquo;s why it feels clunky.
              </>
            }
            rows={[
              ['The ending is in the middle.', '“Unveiled in London” sits halfway down.'],
              ['About 6,000px of pictures with no story.'],
              ['The same points are made two or three times.'],
            ]}
          >
            <b>One call is yours.</b> You placed &ldquo;Unveiled in London&rdquo; mid-page twice. I&rsquo;d move it to
            the very end so the page closes on its strongest proof.
          </Session>
          <figcaption className={CAP}>
            One of my own sessions, 28 December 2026, shortened and with my spelling tidied. I rebuilt the page, and{' '}
            <Link href="/casestudy/cognition#close" className={LINK}>
              it now ends on the London unveiling
            </Link>
            .
          </figcaption>
        </figure>
      </section>

      <section id="specialists" className={SECTION}>
        <div className={TEXT}>
          <H2>The specialists became the whole product</H2>
          <p className={BODY}>
            The first version had 28 written design specialists, and a tool that turned a brief into colours, type and
            components. In March 2026 I removed the tool, about 27,600 lines of it. The specialists were always the
            product, and Claude could already do the reasoning.
          </p>
        </div>
        <div className={`${WIDE} mt-14 grid gap-10 md:grid-cols-2 md:gap-8`}>
          <figure>
            <p className={TAG}>September 2025, with the builder</p>
            <Steps rows={WITH_BUILDER} />
            <figcaption className={CAP}>The builder chose specialists by matching keywords in the brief.</figcaption>
          </figure>
          <figure>
            <p className={TAG}>March 2026, without it</p>
            <Steps rows={WITHOUT_BUILDER} />
            <figcaption className={CAP}>
              Claude reads the specialist&rsquo;s notes and works from them directly.
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="canvas" className={SECTION}>
        <div className={TEXT}>
          <H2>The paid canvas competed with Figma</H2>
          <p className={BODY}>
            In April I designed a paid version. Claude worked in the terminal while a page filled with your colours,
            type and spacing. I took the canvas out after two weeks, and payment never opened.
          </p>
          <p className={`${BODY} mt-5`}>
            I had no clear signal that it solved the core problem designers face. It also put me in competition with
            tools like Figma and Cursor, which was never my goal.
          </p>
        </div>
        <figure className={`${WIDE} mt-14`}>
          <Screen>
            <Image
              src={`${IMG}/v4.jpg`}
              alt="The canvas: dark tiles for colour palette, typography, spacing and token architecture, with a plan showing ten free commands"
              width={1280}
              height={800}
              sizes="(max-width: 1200px) 100vw, 1152px"
              className="block aspect-[16/10] w-full object-cover object-top"
            />
          </Screen>
          <figcaption className={CAP}>
            The canvas in April 2026, filled with sample data. On the right, the ten free commands you got before
            paying.
          </figcaption>
        </figure>
      </section>

      <section id="unverified" className={SECTION}>
        <div className={TEXT}>
          <H2>Reviews now list what wasn&rsquo;t checked</H2>
          <p className={BODY}>
            When Claude only reads the code, it can&rsquo;t see the finished screen. So in August, 36 of the specialists
            gained a rule: say what you can prove, and mark the rest as unverified.
          </p>
        </div>
        <figure className={`${TEXT} mt-12`}>
          <Session
            ask={
              <>
                <b>/design-critic</b> Here&rsquo;s my studio&rsquo;s site. Help me.
              </>
            }
            lead="Ranked worst first:"
            rows={[
              ['Blocking: the proof contradicts itself.', 'A case study says Next.js; the site runs WordPress.'],
              ['Blocking: the contact email is misspelt.', 'Enquiries may never arrive.'],
              ['Significant: white on orange, 3.2:1.', 'Text needs 4.5:1.'],
            ]}
          >
            <b>Not checked:</b> the contact form and load speed.
          </Session>
          <figcaption className={CAP}>A real designer&rsquo;s review in Claude, shortened, with names removed.</figcaption>
        </figure>

        <div className={`${TEXT} mt-[72px] md:mt-24`}>
          <h3 className="mb-3.5 text-[26px] font-bold leading-[1.2] text-text-primary md:text-[32px]">
            Why it&rsquo;s called a product designer
          </h3>
          <p className={BODY}>
            In May the site called it a senior designer. &ldquo;Senior&rdquo; is an abstract word, and I thought it
            would confuse people about what this offers, so by August I had changed it to &ldquo;product
            designer&rdquo;.
          </p>
        </div>
        <div className={`${WIDE} mt-10 grid gap-10 md:grid-cols-2 md:gap-8`}>
          {(
            [
              ['v6', 'May 2026', 'senior designer'],
              ['v7', 'August 2026', 'product designer'],
            ] as const
          ).map(([k, when, name]) => (
            <figure key={k}>
              <p className={TAG}>{when}</p>
              <Screen>
                <Image
                  src={`${IMG}/${k}.jpg`}
                  alt={`Home page headline: dwic is a ${name} inside your terminal`}
                  width={1280}
                  height={445}
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="block aspect-[1280/445] w-full object-cover object-top"
                />
              </Screen>
              <figcaption className={CAP}>The home page with &ldquo;{name}&rdquo;.</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="usage" className={SECTION}>
        <div className={TEXT}>
          <H2>It&rsquo;s used most in Claude Code</H2>
          <p className={BODY}>
            For months the main product was an audit you ran in a terminal. I tested it several times, and kept asking
            whether people needed it. I already had an audit in{' '}
            <Link href="/casestudy/aiex" className={LINK}>
              aiuxdesign.guide
            </Link>
            , so I was building the same thing in two places.
          </p>
          <p className={`${BODY} mt-5`}>
            Claude&rsquo;s directory didn&rsquo;t allow the audit either, so the plugin went in with the specialists
            alone. It was listed on 14 December, nine months after my first try.
          </p>
          <p className={`${BODY} mt-5`}>
            Most installs come from Claude.ai, but people use it most in Claude Code, which runs in the terminal and the
            desktop app. In the week to 27 December, 323 accounts used it there, 260 in Cowork and 49 in Claude.ai.
          </p>
        </div>
        <UsageCarousel />
      </section>

      <section id="versions" className="mt-24 scroll-mt-24 bg-[#f5f6f8] py-20 md:mt-[120px] md:py-24">
        <div className={WIDE}>
          <H2>All eight versions</H2>
          <ol className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {VERSIONS.map(([when, title, note], i) => (
              <li key={when}>
                <Image
                  src={`${IMG}/v${i + 1}.jpg`}
                  alt={`${title}, ${when}`}
                  width={1280}
                  height={800}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px"
                  className={`block aspect-[16/10] w-full rounded-lg border border-[#c8cfd9] bg-white object-top ${i === 5 ? 'object-contain' : 'object-cover'}`}
                />
                <p className="mt-3 text-[15px] text-[#5b6475]">{when}</p>
                <p className="mt-0.5 text-[18px] font-bold text-text-primary">{title}</p>
                <p className="mt-0.5 text-[15px] leading-[1.5] text-[#5b6475]">{note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="close" className="bg-[#162036] pb-[104px] pt-24 text-white" style={{ colorScheme: 'only light' }}>
        <div className={TEXT}>
          <H2 light>What I still need to find out</H2>
          <dl className="mt-11 grid gap-8 sm:grid-cols-2">
            {(
              [
                ['1 in 3', 'people who installed it have used it'],
                ['41%', 'of new users came back within a week'],
              ] as const
            ).map(([k, v]) => (
              <div key={k}>
                <dt className="text-[40px] font-bold leading-[1.05] tracking-[-0.02em] md:text-[54px]">{k}</dt>
                <dd className="mt-2 text-[17px] leading-[1.5] text-[#d5dae3]">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-9 text-[18px] leading-[1.6] text-[#d5dae3] md:text-[19px]">
            These are the numbers after 17 days. It&rsquo;s too early to say whether people will keep using it.
          </p>
          <a
            href="https://www.designwithclaude.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-lg bg-white px-6 py-3.5 text-[17px] font-bold text-[#162036] transition-colors hover:bg-[#e2e5ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            See it at designwithclaude.com
          </a>
        </div>
      </section>

      <div className={`${TEXT} mt-12 pb-8`}>
        <p className="text-base leading-relaxed text-gray-600">
          Figures are from Claude&rsquo;s plugin directory, 14 to 30 December 2026. The seven older screens were rebuilt
          from the project&rsquo;s saved history.
        </p>
      </div>

      <CaseStudyFooter />
      <ScrollToTopButton />
    </main>
  );
}
