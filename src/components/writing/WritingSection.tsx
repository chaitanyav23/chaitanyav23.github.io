import { BookOpen } from 'lucide-react';
import { writingNotes } from '@/content/profile';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';

export function WritingSection() {
  return (
    <section id="writing" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Reveal>
        <SectionHeading
          eyebrow="Writing"
          title={writingNotes.heading}
        />
      </Reveal>

      <Reveal delay={0.08} className="mt-8">
        <div className="rounded-2xl border border-dashed border-line-bright/80 bg-surface/65 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-accent/35 bg-indigo-accent/10 text-indigo-soft">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-soft">
                {writingNotes.status}
              </p>
              <p className="text-sm text-muted">{writingNotes.description}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {writingNotes.plannedTopics.map((topic, idx) => (
              <div
                key={topic}
                className="rounded-xl border border-line/70 bg-midnight/60 p-4"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                  Draft topic 0{idx + 1}
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/85">{topic}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
