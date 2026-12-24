'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/#work', label: 'Case studies' },
  { href: '/#writing', label: 'Writing' },
  { href: '/resume', label: 'Résumé' },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Case studies and Writing point at homepage sections. Arriving from another page, Next
  // lands at the top, so scroll to the section once it has rendered.
  useEffect(() => {
    if (pathname !== '/' || !window.location.hash) return;
    const id = window.location.hash.slice(1);
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }), 150);
    return () => clearTimeout(t);
  }, [pathname]);

  // Already on the homepage: glide to the section instead of jumping.
  const toSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname !== '/' || !href.startsWith('/#')) return;
    const el = document.getElementById(href.slice(2));
    if (!el) return;
    e.preventDefault();
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    history.replaceState(null, '', href);
  };

  // The homepage hero sits on the grain tint, so the bar matches it there.
  const tint = pathname === '/' ? 'bg-background-grain' : 'bg-background';
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname?.startsWith(href));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full py-2 transition-[box-shadow,border-color] duration-200 ${tint} ${
        scrolled ? 'border-b border-border shadow-sm' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-3 px-6">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-[17px] font-bold text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-focus)] rounded"
        >
          <Image src="/images/profile/avatar.jpg" alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" priority />
          imran
        </Link>

        <button
          className="md:hidden flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-1.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-focus)]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <span className={`block h-0.5 w-6 bg-foreground transition-transform duration-200 ${mobileMenuOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-foreground transition-opacity duration-200 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
          <span className={`block h-0.5 w-6 bg-foreground transition-transform duration-200 ${mobileMenuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-1 text-[15px]">
            {LINKS.map(l => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? 'page' : undefined}
                  onClick={e => toSection(e, l.href)}
                  className={`inline-flex min-h-[44px] items-center border-b-2 px-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-focus)] ${
                    isActive(l.href)
                      ? 'border-[#162036] font-semibold text-text-primary'
                      : 'border-transparent text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className={`md:hidden absolute top-full left-0 right-0 border-b border-border bg-background/95 py-4 shadow-md backdrop-blur-md transition-[opacity,transform,visibility] duration-200 ${
            mobileMenuOpen ? 'visible translate-y-0 opacity-100' : 'invisible pointer-events-none -translate-y-4 opacity-0'
          }`}
        >
          <nav id="mobile-menu" aria-label="Main mobile" className="px-6">
            <ul className="flex flex-col gap-1">
              {LINKS.map(l => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? 'page' : undefined}
                    className={`block py-3 ${isActive(l.href) ? 'font-semibold text-text-primary' : 'text-text-secondary'}`}
                    onClick={e => {
                      setMobileMenuOpen(false);
                      toSection(e, l.href);
                    }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
