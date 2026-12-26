'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import {
  DOMAIN_FILTERS,
  meetingsNote,
  projects,
  type DomainFilter,
  type ProjectRecord,
} from '@/content/projects';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';
import { TiltCard } from '@/components/motion/TiltCard';
import { VerifiedCounter } from '@/components/motion/VerifiedCounter';
import { cn } from '@/lib/cn';

const STATUS_STYLES: Record<ProjectRecord['statusTone'], string> = {
  live: 'border-emerald-ok/40 bg-emerald-ok/10 text-emerald-ok',
  verified: 'border-cyan-accent/40 bg-cyan-accent/10 text-cyan-soft',
  research: 'border-indigo-accent/45 bg-indigo-accent/10 text-indigo-soft',
  collab: 'border-indigo-accent/35 bg-card text-indigo-soft',
  prototype: 'border-line-bright bg-card text-muted',
  discontinued: 'border-amber-warn/40 bg-amber-warn/10 text-amber-warn',
};

export function ProjectsExplorer({ showHeading = true }: { showHeading?: boolean }) {
  const [activeFilter, setActiveFilter] = useState<'All' | DomainFilter>('All');

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.domains.includes(activeFilter));

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      {showHeading && (
        <Reveal>
          <SectionHeading
            eyebrow="Selected Projects"
            title="Evidence-grounded systems & prototypes."
            description="Prioritised by technical depth and verification maturity. Open any card for the full 11-section architecture, evaluation, and limitations breakdown."
          />
        </Reveal>
      )}

      {/* Domain filter bar */}
      <Reveal delay={0.05} className="mt-8">
        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="flex flex-wrap gap-2"
        >
          {(['All', ...DOMAIN_FILTERS] as const).map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  'relative rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-colors',
                  active
                    ? 'border-cyan-accent/60 bg-cyan-accent/12 text-cyan-soft'
                    : 'border-line bg-surface/75 text-muted hover:border-line-bright hover:text-ink',
                )}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Project cards grid */}
      <motion.div
        layout
        className="mt-8 grid gap-6 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => {
            const isHeroCard =
              activeFilter === 'All' && (project.slug === 'bazaarlens' || project.slug === 'finn');
            return (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.19, 0.78, 0.25, 1],
                }}
                className={cn(isHeroCard && 'md:col-span-1')}
              >
                <TiltCard className="h-full">
                  <article className="group flex h-full flex-col rounded-2xl border border-line/85 bg-surface/85 p-6 shadow-card transition-colors hover:border-cyan-accent/45">
                    {/* Meta row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-dim">
                        {String(project.order).padStart(2, '0')} · {project.projectType}
                      </span>
                      <span
                        className={cn(
                          'rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium',
                          STATUS_STYLES[project.statusTone],
                        )}
                      >
                        {project.status}
                      </span>
                    </div>

                    {/* Title & one-liner */}
                    <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.015em] text-ink transition-colors group-hover:text-cyan-soft sm:text-[1.75rem]">
                      <Link href={`/projects/${project.slug}/`} className="focus:outline-none">
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {project.oneLiner}
                    </p>

                    {/* Compact verified metrics strip */}
                    <div className="mt-5 grid grid-cols-2 gap-2.5">
                      {project.cardMetrics.slice(0, 4).map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-line/70 bg-midnight/65 px-3 py-2.5"
                        >
                          <p className="font-mono text-[15px] font-medium text-ink">
                            <VerifiedCounter
                              target={m.numeric}
                              decimals={m.decimals}
                              prefix={m.prefix}
                              suffix={m.suffix}
                              fallback={m.value}
                            />
                          </p>
                          <p className="mt-0.5 text-[10.5px] leading-snug text-dim">{m.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Personal contribution */}
                    <p className="mt-4 rounded-lg border border-line/60 bg-card/45 px-3 py-2 text-xs leading-relaxed text-muted">
                      <strong className="font-medium text-ink/90">Role:</strong>{' '}
                      {project.contribution}
                    </p>

                    {/* Tech tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 6).map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-line bg-card/80 px-2 py-0.5 font-mono text-[10.5px] text-muted"
                        >
                          {t}
                        </span>
                      ))}
                      {project.technologies.length > 6 && (
                        <span className="rounded-md border border-line/60 px-2 py-0.5 font-mono text-[10.5px] text-dim">
                          +{project.technologies.length - 6}
                        </span>
                      )}
                    </div>

                    {/* Footer actions */}
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-4">
                      <Link
                        href={`/projects/${project.slug}/`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cyan-soft transition-colors hover:text-ink"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>

                      <div className="flex items-center gap-3">
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-ok hover:text-ink"
                          >
                            <ExternalLink className="h-3 w-3" />
                            <span>{project.demoLabel || 'Demo'}</span>
                          </a>
                        )}
                        {project.paperUrl && (
                          <a
                            href={project.paperUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-indigo-soft hover:text-ink"
                          >
                            <span>arXiv</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-muted hover:text-cyan-soft"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>Source</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Secondary note for Meetings prototype */}
      <Reveal delay={0.1} className="mt-8">
        <div className="flex flex-col gap-3 rounded-xl border border-line/70 bg-card/45 px-5 py-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:text-sm">
          <p>
            <strong className="font-medium text-ink">{meetingsNote.title}:</strong>{' '}
            {meetingsNote.description}
          </p>
          <a
            href={meetingsNote.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-none items-center gap-1 font-mono text-xs text-cyan-soft hover:text-ink"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
