'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navLinks, profile } from '@/content/profile';
import { cn } from '@/lib/cn';

function normalizePath(p: string): string {
  if (!p) return '/';
  const cleaned = p.replace(/^\/~chaitanyav23/, '') || '/';
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
}

export function Navbar() {
  const pathname = normalizePath(usePathname() || '/');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <div
        className={cn(
          'mx-auto flex max-w-5xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-300 sm:px-4',
          scrolled
            ? 'border-line-bright/80 bg-surface/88 shadow-card backdrop-blur-xl'
            : 'border-line/70 bg-surface/72 backdrop-blur-md',
        )}
      >
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-full px-2 py-1 text-sm font-medium text-ink transition-colors hover:text-cyan-soft"
          aria-label={`${profile.name} — Home`}
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-cyan-accent/35 bg-elevated font-mono text-[11px] font-medium tracking-tight text-cyan-soft transition-transform group-hover:scale-105">
            {profile.monogram}
          </span>
          <span className="hidden font-display text-[17px] tracking-tight sm:inline">
            {profile.firstName}
          </span>
        </Link>

        {/* Desktop floating pill nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 md:flex">
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors',
                  active ? 'text-ink' : 'text-muted hover:text-ink',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full border border-cyan-accent/30 bg-elevated/90"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.arxiv}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-indigo-accent/35 bg-indigo-accent/10 px-3 py-1.5 font-mono text-[11px] font-medium text-indigo-soft transition-colors hover:border-cyan-accent/50 hover:text-cyan-soft sm:inline-flex"
          >
            arXiv:2607.24958
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-cyan-accent/50 md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.19, 0.78, 0.25, 1] }}
            className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-line-bright/70 bg-surface/95 p-3 shadow-card backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                      active
                        ? 'border border-cyan-accent/30 bg-elevated text-cyan-soft'
                        : 'text-muted hover:bg-card hover:text-ink',
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={profile.arxiv}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 rounded-xl border border-indigo-accent/30 bg-indigo-accent/10 px-4 py-2.5 font-mono text-xs text-indigo-soft"
              >
                Paper: arXiv:2607.24958 ↗
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
