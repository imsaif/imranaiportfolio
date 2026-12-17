'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';


import DraggableTile from './hero/DraggableTile';
import DotPortrait from './hero/DotPortrait';
import { ChalkTrail, IntroIcon, IntroReveal, usePluginIntro } from './hero/PluginIntro';

// Each link opens the plugin's page in Claude, where it can be added.
const PLUGINS = [
  {
    name: 'dwic',
    // Directory usage page, through 15 Dec 2026: 50+ organisations, 266 installs.
    proof: 'Used by 50+ orgs worldwide',
    what: 'Audits a design system, then fixes what it finds with 50 design skills.',
    icon: '/images/logos/dwic-icon.svg',
    href: 'https://claude.ai/customize/plugins/id/2a816308-8cd9-4bee-948a-ed2d13277ec9%40anthropic-plugin-directory?via=directory',
  },
  {
    name: 'gist',
    what: 'Writes a .gist file so AI coding tools describe your product correctly.',
    icon: '/images/logos/llmsgist-icon.svg',
    href: 'https://claude.ai/customize/plugins/id/1eb57ce5-8e99-42c0-89bc-5d49157309f9%40anthropic-plugin-directory?via=directory',
  },
  {
    name: 'kalam',
    what: 'Short, phone-friendly teaching help for village teachers, in their own language.',
    icon: '/images/logos/kalam-chalk-2.svg',
    href: 'https://claude.ai/customize/plugins/id/4428b4e9-d985-4cde-8103-a96f65bf1ccd%40anthropic-plugin-directory?via=directory',
  },
];

interface TextTypeProps {
  text: string[];
  typingSpeed?: number;
  pauseDuration?: number;
  cursorCharacter?: string;
  className?: string;
}

const TextType = ({
  text,
  typingSpeed = 90,
  pauseDuration = 1500,
  cursorCharacter = '|',
  className = '',
}: TextTypeProps) => {
  const [displayText, setDisplayText] = useState('');
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [cursorOn, setCursorOn] = useState(true);

  useEffect(() => {
    const current = text[currentTextIndex];
    if (!current) return;

    let t: ReturnType<typeof setTimeout>;
    if (isDeleting) {
      if (displayText.length === 0) {
        setIsDeleting(false);
        setCurrentTextIndex(i => (i + 1) % text.length);
        setCurrentCharIndex(0);
      } else {
        t = setTimeout(() => setDisplayText(prev => prev.slice(0, -1)), typingSpeed / 2);
      }
    } else {
      if (currentCharIndex < current.length) {
        t = setTimeout(() => {
          setDisplayText(prev => prev + current[currentCharIndex]);
          setCurrentCharIndex(i => i + 1);
        }, typingSpeed);
      } else {
        t = setTimeout(() => setIsDeleting(true), pauseDuration);
      }
    }
    return () => clearTimeout(t);
  }, [displayText, currentCharIndex, isDeleting, currentTextIndex, text, typingSpeed, pauseDuration]);

  useEffect(() => {
    const i = setInterval(() => setCursorOn(c => !c), 500);
    return () => clearInterval(i);
  }, []);

  return (
    <span className={className}>
      {displayText}
      <span style={{ opacity: cursorOn ? 1 : 0 }}>{cursorCharacter}</span>
    </span>
  );
};

const Hero = () => {
  // Plugin tiles can be dragged anywhere inside the hero.
  const heroRef = useRef<HTMLElement>(null);
  const intro = usePluginIntro();
  const reduceMotion = useReducedMotion();

  // overflow-x clip: the plugin icons fly in from past the screen edges.
  return (
    <section ref={heroRef} style={{ overflowX: 'clip' }} className="relative w-full px-4 xs:px-5 sm:px-6 md:px-8">
      <div className="container mx-auto max-w-5xl">
        <div className="relative flex min-h-[calc(100vh-53px)] flex-col items-center justify-center text-center py-16">
              {/*
                Above the fold, so it is the likely LCP element: priority skips
                the lazy-load wait. The source is a 1024px square with no alpha,
                and the hero is white, so it sits on the page without a cutout.
              */}
              <motion.div
                // A quick fade in, then the portrait holds still: only the eyes
                // move. Reduced motion drops straight to the resting state.
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                animate={
                  reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1 }
                }
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : {
                        opacity: { duration: 0.45, ease: [0.23, 1, 0.32, 1] },
                        scale: { duration: 0.45, ease: [0.23, 1, 0.32, 1] },
                      }
                }
                className="mb-5 md:mb-6"
              >
                {/* Dots near the pointer push away and spring back. */}
                <DotPortrait width={168} height={216} />
              </motion.div>
              <h1
                className="tracking-tight leading-[1.6] max-w-4xl"
                style={{ color: 'var(--text-hero)' }}
              >
                <span className="block text-[11px] xs:text-xs md:text-sm font-bold uppercase tracking-[0.08em] text-text-secondary">
                  Senior Product Designer and Design Engineer
                </span>
                <span className="mt-5 md:mt-7 block text-balance text-3xl xs:text-4xl md:text-5xl lg:text-6xl font-bold">
                  I design and build
                </span>
                {/* Cycling text sits last so nothing downstream can reflow as it types. */}
                <TextType
                  text={['audit tools', 'MCP servers', 'design systems']}
                  typingSpeed={90}
                  pauseDuration={1800}
                  className="mt-4 md:mt-6 block text-base xs:text-lg md:text-xl font-medium uppercase tracking-[0.08em] text-text-secondary min-h-[1.8em]"
                />
              </h1>
              <div className="mt-8 md:mt-10 flex flex-col items-center">
                {/* Listed in Claude's plugin directory as of 17 Dec 2026. Aiux is still in review, so it stays off. */}
                <p className="text-base font-semibold text-text-primary">Live in Claude&rsquo;s plugin directory</p>
                <ul className="mt-3 mb-12 grid w-full max-w-4xl grid-cols-1 gap-4 px-4 text-left sm:grid-cols-3">
                  {PLUGINS.map(p => (
                    <DraggableTile key={p.name} bounds={heroRef}>
                      {onClickCapture => (
                        <a
                        onClickCapture={onClickCapture}
                        draggable={false}
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative flex h-full flex-col rounded-xl border border-gray-200 bg-white px-5 py-6 transition-[border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-[0_10px_24px_-12px_rgba(16,24,40,0.25)] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        {p.name === 'kalam' && <ChalkTrail phase={intro} />}
                        <span className="flex items-center gap-3">
                          <IntroIcon name={p.name} phase={intro}>
                            <Image src={p.icon} alt="" width={32} height={32} draggable={false} className="h-8 w-8 rounded-lg" />
                          </IntroIcon>
                          <IntroReveal name={p.name} phase={intro} className="font-semibold text-text-primary">
                            {p.name}
                          </IntroReveal>
                        </span>
                        <IntroReveal name={p.name} phase={intro} className="flex flex-1 flex-col">
                        {'proof' in p && p.proof ? (
                          <span className="mt-3 w-fit rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-text-primary">{p.proof}</span>
                        ) : null}
                        <span className="mt-3 text-sm leading-relaxed text-text-secondary">{p.what}</span>
                        <span className="mt-auto pt-5 text-sm font-medium text-text-primary">
                          Get the plugin <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">&rarr;</span>
                          <span className="sr-only"> (opens in a new tab)</span>
                        </span>
                        </IntroReveal>
                      </a>
                      )}
                    </DraggableTile>
                  ))}
                </ul>
              </div>

              {/*
                The hero owns a full screen, so nothing below it peeks through.
                This cue says there is more, and is a real link so keyboard and
                screen-reader users get the same affordance. Arrow only: the
                word "work" already appears in the strip
                heading just below, and three in a column read as a stutter. motion-safe keeps
                it still for anyone who asked for reduced motion.
              */}
              <a
                href="#work"
                aria-label="Scroll to selected work"
                onClick={event => {
                  const target = document.getElementById('work');
                  if (!target) return;
                  // The default anchor jump lands on the filmstrip with no
                  // travel, which reads as a glitch rather than a move.
                  // Reduced motion keeps the instant jump on purpose.
                  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
                  event.preventDefault();
                  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="group absolute bottom-8 flex flex-col items-center p-2 text-text-tertiary transition-colors hover:text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
              >
                <svg
                  aria-hidden="true"
                  // Still on phones: an endless bounce costs battery and
                  // attention on a small screen for decoration nobody needs.
                  className="h-5 w-5 md:motion-safe:animate-[bounce_2.4s_ease-in-out_infinite]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
