'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, AlertTriangle } from 'lucide-react';
import { exlBaselineComparison, exlFrameworkMetrics, experiences } from '@/content/experience';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';
import { cn } from '@/lib/cn';

interface ExperienceTimelineProps {
  compact?: boolean;
  headingAs?: 'h1' | 'h2';
}

export function ExperienceTimeline({ compact = false, headingAs = 'h2' }: ExperienceTimelineProps) {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Reveal>
        <SectionHeading
          as={headingAs}
          eyebrow="Experience"
          title="Engineering & research internships."
          description="Applied AI research, backend prototyping, and machine learning work—reporting verified metrics alongside their trade-offs and scope limits."
        />
      </Reveal>

      <div className="relative mt-12 space-y-8 border-l border-line pl-6 sm:pl-10">
        {experiences.map((exp, idx) => (
          <Reveal key={exp.id} delay={idx * 0.08}>
            <article className="relative rounded-2xl border border-line/85 bg-surface/80 p-6 shadow-card transition-colors hover:border-line-bright sm:p-7">
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-cyan-accent/70 bg-midnight sm:-left-[49px] sm:h-5 sm:w-5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-accent" />
              </span>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-dim">
                    <span className="text-cyan-soft">{exp.index}</span>
                    <span>·</span>
                    <span>{exp.type}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-medium text-ink sm:text-[1.8rem]">
                    {exp.org} <span className="text-dim">/</span>{' '}
                    <span className="text-indigo-soft">{exp.role}</span>
                  </h3>
                </div>
                <span className="w-fit rounded-full border border-line-bright/70 bg-card px-3 py-1 font-mono text-[11px] text-muted">
                  {exp.dates}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                <strong className="font-medium text-ink">Problem:</strong> {exp.problem}
              </p>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink/90 sm:text-[15px]">
                {exp.contributions.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-cyan-accent/80" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* EXL verified metrics & trade-off visual */}
              {exp.id === 'exl' && (
                <div className="mt-6 rounded-xl border border-line/80 bg-midnight/65 p-4 sm:p-5">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-soft">
                      Proposed Dual-Path vs. Single-Path Baseline
                    </p>
                    <span className="font-mono text-[10px] text-dim">
                      8 public recordings · ~31.5 min
                    </span>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {exlBaselineComparison.map((row) => (
                      <div
                        key={row.metric}
                        className={cn(
                          'rounded-lg border p-3',
                          row.direction === 'tradeoff'
                            ? 'border-amber-warn/40 bg-amber-warn/[0.05]'
                            : 'border-line/80 bg-card/65',
                        )}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="flex items-center gap-1.5 font-medium text-ink">
                            {row.direction === 'tradeoff' && (
                              <AlertTriangle className="h-3.5 w-3.5 text-amber-warn" aria-hidden="true" />
                            )}
                            {row.metric}
                          </span>
                          <span
                            className={cn(
                              'font-mono text-[10.5px]',
                              row.direction === 'tradeoff' ? 'text-amber-warn' : 'text-emerald-ok',
                            )}
                          >
                            {row.delta}
                          </span>
                        </div>
                        <div className="mt-2 flex items-baseline gap-3 font-mono text-sm tabular-nums">
                          <span className="text-ink">{row.proposed}</span>
                          <span className="text-[11px] text-dim">vs. {row.baseline}</span>
                        </div>
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${Math.min(100, row.proposedVal)}%` }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 0.7, ease: [0.19, 0.78, 0.25, 1] }}
                            className={cn(
                              'h-full rounded-full',
                              row.direction === 'tradeoff' ? 'bg-amber-warn' : 'bg-cyan-accent',
                            )}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {!compact && (
                    <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line/60 pt-4 sm:grid-cols-4 lg:grid-cols-7">
                      {exlFrameworkMetrics.map((m) => (
                        <div key={m.label} className="rounded-lg bg-card/50 p-2.5">
                          <p className="font-mono text-sm font-medium text-ink tabular-nums">{m.value}</p>
                          <p className="mt-0.5 text-[10.5px] leading-snug text-dim">{m.label}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-1.5">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-card px-2.5 py-1 font-mono text-[11px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {exp.note && (
                <p className="mt-4 rounded-lg border border-line/70 bg-card/45 px-3.5 py-2.5 text-xs leading-relaxed text-dim">
                  {exp.note}
                </p>
              )}

              {exp.links.length > 0 && (
                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-line/60 pt-4">
                  {exp.links.map((lk) =>
                    lk.external ? (
                      <a
                        key={lk.label}
                        href={lk.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-cyan-soft transition-colors hover:text-ink"
                      >
                        <span>{lk.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link
                        key={lk.label}
                        href={lk.href}
                        className="inline-flex items-center gap-1 font-mono text-xs text-cyan-soft transition-colors hover:text-ink"
                      >
                        <span>{lk.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ),
                  )}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
