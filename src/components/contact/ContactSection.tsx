'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/content/profile';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';

export function ContactSection({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Reveal>
        <SectionHeading
          as={headingAs}
          eyebrow="Contact"
          title="Let’s talk systems, research, and engineering."
          description="Open to Applied AI, Machine Learning, and Research Engineering opportunities and technical collaborations."
        />
      </Reveal>

      <Reveal delay={0.08} className="mt-10">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-cyan-accent/35 bg-surface/85 p-6 shadow-card">
            <Mail className="h-5 w-5 text-cyan-accent" aria-hidden="true" />
            <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-dim">
              Email
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-1 block break-all font-display text-xl text-ink hover:text-cyan-soft"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-line-bright px-3 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-cyan-accent hover:text-cyan-soft"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-ok" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied address' : 'Copy email'}</span>
            </button>
          </div>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-line/85 bg-surface/85 p-6 shadow-card transition-colors hover:border-indigo-accent/55"
          >
            <Github className="h-5 w-5 text-indigo-accent" aria-hidden="true" />
            <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-dim">
              GitHub
            </p>
            <p className="mt-1 flex items-center gap-1 font-display text-xl text-ink group-hover:text-cyan-soft">
              <span>chaitanyav23</span>
              <ArrowUpRight className="h-4 w-4 opacity-70" />
            </p>
            <p className="mt-3 text-xs text-muted">Repositories, code, and experiment artifacts.</p>
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-line/85 bg-surface/85 p-6 shadow-card transition-colors hover:border-indigo-accent/55"
          >
            <Linkedin className="h-5 w-5 text-indigo-accent" aria-hidden="true" />
            <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-dim">
              LinkedIn
            </p>
            <p className="mt-1 flex items-center gap-1 font-display text-xl text-ink group-hover:text-cyan-soft">
              <span>Chaitanya Vishnoi</span>
              <ArrowUpRight className="h-4 w-4 opacity-70" />
            </p>
            <p className="mt-3 text-xs text-muted">Professional profile and messaging.</p>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
