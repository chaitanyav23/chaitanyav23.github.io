import { skillGroups } from '@/content/skills';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';
import { cn } from '@/lib/cn';

export function SkillsMatrix() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Reveal>
        <SectionHeading
          eyebrow="Technical Stack"
          title="Tools grounded in documented work."
          description="Only technologies used in verified repositories, internships, or research projects—distinguishing hands-on implementation from tools explored."
        />
      </Reveal>

      <div className="mt-6 flex flex-wrap items-center gap-4 font-mono text-[11px] text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-cyan-accent" aria-hidden="true" />
          Hands-on
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-line-bright" aria-hidden="true" />
          Explored / Familiar
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, idx) => (
          <Reveal key={group.category} delay={idx * 0.04}>
            <div className="h-full rounded-2xl border border-line/80 bg-surface/80 p-5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.15em] text-cyan-soft">
                {group.category}
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item.name}
                    className={cn(
                      'rounded-md border px-2.5 py-1 text-xs transition-colors',
                      item.level === 'handsOn'
                        ? 'border-cyan-accent/30 bg-card text-ink'
                        : 'border-line bg-midnight/60 text-dim',
                    )}
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
