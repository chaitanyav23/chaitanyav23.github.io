import { Users } from 'lucide-react';
import { leadership } from '@/content/profile';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';

export function LeadershipSection() {
  return (
    <section id="leadership" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Reveal>
        <SectionHeading
          eyebrow="Leadership & Responsibility"
          title="Building technical community at IIT Kanpur."
        />
      </Reveal>

      <Reveal delay={0.08} className="mt-8">
        <div className="rounded-2xl border border-indigo-accent/35 bg-gradient-to-br from-surface via-card/80 to-surface p-6 shadow-card sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-accent/35 bg-cyan-accent/10 text-cyan-soft">
              <Users className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-2xl font-medium text-ink sm:text-[1.85rem]">
                {leadership.title}
              </h3>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-indigo-soft">
                {leadership.organisation}
              </p>
            </div>
          </div>

          <p className="mt-3 font-mono text-[11px] text-dim">{leadership.collaborationNote}</p>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted">
            {leadership.summary}
          </p>

          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {leadership.responsibilities.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-line/75 bg-midnight/60 p-4 text-sm leading-relaxed text-ink/90"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
