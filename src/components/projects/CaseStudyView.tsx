'use client';

import Link from 'next/link';
import { AlertTriangle, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ProjectRecord } from '@/content/projects';
import { DiagramFrame } from '@/components/diagrams/DiagramFrame';
import { InteractivePipeline } from '@/components/diagrams/InteractivePipeline';
import { VerifiedCounter } from '@/components/motion/VerifiedCounter';
import { Reveal } from '@/components/motion/Reveal';

interface CaseStudyViewProps {
  project: ProjectRecord;
  prev?: ProjectRecord;
  next?: ProjectRecord;
}

const TOC_ITEMS = [
  { id: 'problem', label: '01 Problem' },
  { id: 'motivation', label: '02 Motivation' },
  { id: 'decisions', label: '03 Design Decisions' },
  { id: 'architecture', label: '04 Architecture' },
  { id: 'implementation', label: '05 Implementation' },
  { id: 'contribution', label: '06 My Contribution' },
  { id: 'evaluation', label: '07 Evaluation' },
  { id: 'results', label: '08 Results' },
  { id: 'limitations', label: '09 Limitations' },
  { id: 'status', label: '10 Current Status' },
  { id: 'links', label: '11 Links' },
];

export function CaseStudyView({ project, prev, next }: CaseStudyViewProps) {
  const cs = project.caseStudy;

  return (
    <article className="mx-auto max-w-6xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
      <Link
        href="/projects/"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-cyan-soft"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>All Projects</span>
      </Link>

      {/* Header */}
      <header className="mt-6 border-b border-line/80 pb-8">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span className="text-cyan-soft">{project.projectType}</span>
          <span className="text-dim">·</span>
          <span className="rounded-full border border-line-bright bg-card px-3 py-0.5 text-ink/90">
            {project.status}
          </span>
        </div>

        <h1 className="mt-4 font-display text-4xl font-medium tracking-[-0.025em] text-ink sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
          {project.oneLiner}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {project.cardMetrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-line/80 bg-surface/85 p-3.5">
              <p className="font-mono text-lg font-medium text-ink">
                <VerifiedCounter
                  target={m.numeric}
                  decimals={m.decimals}
                  prefix={m.prefix}
                  suffix={m.suffix}
                  fallback={m.value}
                />
              </p>
              <p className="mt-0.5 text-xs text-muted">{m.label}</p>
              {m.context && <p className="mt-0.5 font-mono text-[10px] text-dim">{m.context}</p>}
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {cs.links.map((lk) => (
            <a
              key={lk.label}
              href={lk.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-accent/45 bg-cyan-accent/10 px-4 py-2 font-mono text-xs text-cyan-soft transition-colors hover:bg-cyan-accent hover:text-midnight"
            >
              <span>{lk.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </header>

      {/* Main layout with sticky ToC */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="Case study contents" className="sticky top-28 rounded-2xl border border-line/70 bg-surface/70 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
              Case Study Index
            </p>
            <ul className="mt-3 space-y-1.5 text-xs">
              {TOC_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block rounded-md px-2 py-1 text-muted transition-colors hover:bg-card hover:text-cyan-soft"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0 space-y-10 lg:col-span-9">
          {/* Diagram / Interactive Pipeline */}
          {(project.interactiveDiagram || project.cardDiagram) && (
            <Reveal>
              {project.interactiveDiagram ? (
                <InteractivePipeline diagramKey={project.interactiveDiagram} />
              ) : (
                project.cardDiagram && (
                  <DiagramFrame
                    src={project.cardDiagram}
                    alt={`${project.title} architecture diagram`}
                    caption={project.diagramCaption}
                  />
                )
              )}
            </Reveal>
          )}

          <section id="problem" className="scroll-mt-28">
            <h2 className="font-display text-2xl text-ink">01 · Problem</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{cs.problem}</p>
          </section>

          <section id="motivation" className="scroll-mt-28">
            <h2 className="font-display text-2xl text-ink">02 · Motivation</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{cs.motivation}</p>
          </section>

          <section id="decisions" className="scroll-mt-28">
            <h2 className="font-display text-2xl text-ink">03 · Design Decisions</h2>
            <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-ink/90">
              {cs.designDecisions.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-cyan-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="architecture" className="scroll-mt-28">
            <h2 className="font-display text-2xl text-ink">04 · Architecture</h2>
            <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-muted">
              {cs.architecture.map((item) => (
                <li key={item} className="rounded-xl border border-line/70 bg-surface/75 px-4 py-3 text-ink/90">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {/* Real screenshots where available */}
          {project.screenshots && project.screenshots.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2">
              {project.screenshots.map((shot) => (
                <DiagramFrame
                  key={shot.src}
                  src={shot.src}
                  alt={shot.alt}
                  caption={shot.caption}
                  compact
                />
              ))}
            </div>
          )}

          <section id="implementation" className="scroll-mt-28">
            <h2 className="font-display text-2xl text-ink">05 · Implementation</h2>
            <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-muted">
              {cs.implementation.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-indigo-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-line bg-card px-2.5 py-1 font-mono text-[11px] text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <section id="contribution" className="scroll-mt-28 rounded-2xl border border-indigo-accent/30 bg-indigo-accent/[0.05] p-5">
            <h2 className="font-display text-2xl text-ink">06 · My Contribution</h2>
            <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink/90">
              {cs.myContribution.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-indigo-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="evaluation" className="scroll-mt-28">
            <h2 className="font-display text-2xl text-ink">07 · Evaluation Methodology</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{cs.evaluationMethodology}</p>
          </section>

          <section id="results" className="scroll-mt-28">
            <h2 className="font-display text-2xl text-ink">08 · Results</h2>
            <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink/90">
              {cs.resultsSummary.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-emerald-ok" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {cs.resultsTable && (
              <div className="mt-5 overflow-x-auto rounded-xl border border-line/85 bg-surface/80">
                <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
                  <caption className="border-b border-line/60 px-4 py-2.5 text-left font-mono text-[10.5px] uppercase tracking-[0.12em] text-dim">
                    {cs.resultsTable.caption}
                  </caption>
                  <thead>
                    <tr className="border-b border-line/80 font-mono text-[10.5px] uppercase tracking-[0.12em] text-cyan-soft">
                      {cs.resultsTable.headers.map((h) => (
                        <th key={h} className="px-4 py-3 font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/60">
                    {cs.resultsTable.rows.map((row, idx) => (
                      <tr key={idx}>
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={ci === 0 ? 'px-4 py-2.5 font-medium text-ink' : 'px-4 py-2.5 text-muted'}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section id="limitations" className="scroll-mt-28 rounded-2xl border border-amber-warn/35 bg-amber-warn/[0.04] p-5">
            <h2 className="flex items-center gap-2 font-display text-2xl text-amber-warn">
              <AlertTriangle className="h-5 w-5" />
              09 · Limitations
            </h2>
            <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-ink/90">
              {cs.limitations.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-amber-warn" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="status" className="scroll-mt-28">
            <h2 className="font-display text-2xl text-ink">10 · Current Status</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{cs.currentStatus}</p>
          </section>

          <section id="links" className="scroll-mt-28 border-t border-line/80 pt-6">
            <h2 className="font-display text-2xl text-ink">11 · Repository & Demo Links</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {cs.links.map((lk) => (
                <a
                  key={lk.label}
                  href={lk.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line-bright bg-card px-4 py-2 font-mono text-xs text-ink transition-colors hover:border-cyan-accent hover:text-cyan-soft"
                >
                  <span>{lk.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </section>

          {/* Prev / Next navigation */}
          <nav aria-label="Adjacent case studies" className="grid gap-4 border-t border-line/80 pt-8 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/projects/${prev.slug}/`}
                className="group rounded-xl border border-line bg-surface/75 p-4 transition-colors hover:border-cyan-accent/50"
              >
                <span className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-dim">
                  <ArrowLeft className="h-3 w-3" /> Previous
                </span>
                <p className="mt-1 font-display text-xl text-ink group-hover:text-cyan-soft">{prev.title}</p>
              </Link>
            ) : (
              <div />
            )}
            {next && (
              <Link
                href={`/projects/${next.slug}/`}
                className="group rounded-xl border border-line bg-surface/75 p-4 text-right transition-colors hover:border-cyan-accent/50"
              >
                <span className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-dim">
                  Next <ArrowRight className="h-3 w-3" />
                </span>
                <p className="mt-1 font-display text-xl text-ink group-hover:text-cyan-soft">{next.title}</p>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </article>
  );
}
