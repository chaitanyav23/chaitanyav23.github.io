'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy, FileText, FlaskConical } from 'lucide-react';
import { convofuseResearch, paperData } from '@/content/research';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';

interface ResearchShowcaseProps {
  expanded?: boolean;
  headingAs?: 'h1' | 'h2';
}

export function ResearchShowcase({ expanded = false, headingAs = 'h2' }: ResearchShowcaseProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(paperData.bibtex);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="research" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Reveal>
        <SectionHeading
          as={headingAs}
          eyebrow="Research & Publication"
          title="First-author publication and independent research."
          description="Peer-level first-author publication work alongside independent research engineering—keeping methodology, results, and limitations side by side."
        />
      </Reveal>

      {/* First-author arXiv publication */}
      <Reveal delay={0.08} className="mt-10">
        <article className="overflow-hidden rounded-2xl border border-indigo-accent/40 bg-gradient-to-br from-surface via-card/90 to-[#0d1629] p-6 shadow-card sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.15em]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-accent/45 bg-cyan-accent/10 px-3 py-1 text-cyan-soft">
              <FileText className="h-3.5 w-3.5" />
              {paperData.role}
            </span>
            <span className="rounded-full border border-indigo-accent/40 bg-indigo-accent/10 px-3 py-1 text-indigo-soft">
              {paperData.identifier}
            </span>
            <span className="text-dim">{paperData.date}</span>
          </div>

          <h3 className="mt-5 max-w-4xl font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-ink sm:text-3xl lg:text-[2.15rem]">
            {paperData.title}
          </h3>

          <p className="mt-3 text-sm text-muted">
            {paperData.authors.map((a, i) => (
              <span key={a}>
                {i === 0 ? <strong className="font-semibold text-ink">{a}</strong> : a}
                {i < paperData.authors.length - 1 ? ', ' : ''}
              </span>
            ))}
          </p>
          <p className="mt-1 font-mono text-[11px] text-dim">{paperData.context}</p>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 text-sm leading-relaxed text-muted sm:text-[15px] lg:col-span-7">
              <p>
                <strong className="font-medium text-ink">Problem:</strong> {paperData.problem}
              </p>
              <p>
                <strong className="font-medium text-ink">Architecture:</strong>{' '}
                {paperData.architecture}
              </p>
              <p>
                <strong className="font-medium text-ink">Evaluation setup:</strong>{' '}
                {paperData.methodology}
              </p>
            </div>

            <div className="space-y-3 lg:col-span-5">
              {paperData.keyFindings.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-line/80 bg-midnight/60 p-3.5"
                >
                  <p className="text-xs font-semibold text-cyan-soft">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          {expanded && (
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-amber-warn/35 bg-amber-warn/[0.04] p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-warn">
                  Limitations & Engineering Trade-Offs
                </p>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-muted sm:text-sm">
                  {paperData.limitations.map((lim) => (
                    <li key={lim} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 flex-none rounded-full bg-amber-warn" aria-hidden="true" />
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-line/80 bg-midnight/80 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-dim">
                    BibTeX Citation
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyBibtex}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line-bright px-3 py-1 font-mono text-[10.5px] text-ink transition-colors hover:border-cyan-accent hover:text-cyan-soft"
                  >
                    {copied ? <Check className="h-3 w-3 text-emerald-ok" /> : <Copy className="h-3 w-3" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="mt-2.5 overflow-x-auto font-mono text-[11px] leading-relaxed text-muted">
                  <code>{paperData.bibtex}</code>
                </pre>
              </div>
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={paperData.absUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-cyan-accent px-4 py-2 text-xs font-semibold text-midnight transition-colors hover:bg-cyan-soft"
            >
              <span>arXiv Abstract</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={paperData.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line-bright bg-card px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-cyan-accent/60 hover:text-cyan-soft"
            >
              <span>Read PDF (v1)</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/projects/exl-speech-intelligence/"
              className="inline-flex items-center gap-1.5 rounded-full border border-indigo-accent/40 bg-indigo-accent/10 px-4 py-2 text-xs font-medium text-indigo-soft transition-colors hover:border-cyan-accent/60 hover:text-ink"
            >
              <span>Architecture Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            {!expanded && (
              <button
                type="button"
                onClick={handleCopyBibtex}
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 font-mono text-[11px] text-muted transition-colors hover:border-cyan-accent/50 hover:text-ink"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-ok" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'BibTeX Copied' : 'Copy BibTeX'}</span>
              </button>
            )}
          </div>
        </article>
      </Reveal>

      {/* Independent research & engineering block: ConvoFuse */}
      <Reveal delay={0.14} className="mt-8">
        <article className="rounded-2xl border border-line/85 bg-surface/80 p-6 shadow-card sm:p-7">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-accent/40 bg-indigo-accent/10 px-3 py-1 text-indigo-soft">
              <FlaskConical className="h-3.5 w-3.5" />
              {convofuseResearch.type}
            </span>
            <span className="text-dim">
              {convofuseResearch.corpus.recordings} · {convofuseResearch.corpus.duration} ·{' '}
              {convofuseResearch.corpus.embeddings} · {convofuseResearch.corpus.pairs}
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-medium text-ink">
            {convofuseResearch.title}
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-[15px]">
            {convofuseResearch.summary}
          </p>

          <div className="mt-5 overflow-x-auto rounded-xl border border-line/80 bg-midnight/60">
            <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-line/80 font-mono text-[10.5px] uppercase tracking-[0.12em] text-dim">
                  <th className="px-4 py-3 font-medium">Metric</th>
                  <th className="px-4 py-3 font-medium">Result</th>
                  <th className="px-4 py-3 font-medium">Comparison</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {convofuseResearch.metrics.map((row) => (
                  <tr key={row.metric}>
                    <td className="px-4 py-2.5 text-ink">{row.metric}</td>
                    <td className="px-4 py-2.5 font-mono text-cyan-soft tabular-nums">{row.value}</td>
                    <td className="px-4 py-2.5 text-muted">{row.baseline}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-line/70 bg-card/45 p-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-cyan-soft">
                Independent Ownership &amp; Scope
              </p>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-ink/90 sm:text-sm">
                {convofuseResearch.myContributions.map((c) => (
                  <li key={c} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 flex-none rounded-full bg-cyan-accent" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-amber-warn/30 bg-amber-warn/[0.04] p-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-amber-warn">
                Key Limitations
              </p>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted sm:text-sm">
                {convofuseResearch.limitations.slice(0, expanded ? undefined : 3).map((l) => (
                  <li key={l} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 flex-none rounded-full bg-amber-warn" aria-hidden="true" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-line/60 pt-4">
            <Link
              href="/projects/convofuse/"
              className="inline-flex items-center gap-1 font-mono text-xs text-cyan-soft hover:text-ink"
            >
              <span>Open ConvoFuse Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={convofuseResearch.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-muted hover:text-cyan-soft"
            >
              <span>GitHub Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
