import { Camera } from 'lucide-react';
import { aboutParagraphs, aboutPillars, galleryPlaceholders } from '@/content/profile';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { Reveal } from '@/components/motion/Reveal';

export function AboutSection({
  includeGallery = true,
  headingAs = 'h2',
}: {
  includeGallery?: boolean;
  headingAs?: 'h1' | 'h2';
}) {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Reveal>
        <SectionHeading
          as={headingAs}
          eyebrow="About"
          title="Engineering at the boundary of ML research and usable systems."
        />
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <Reveal delay={0.05} className="space-y-4 text-[15.5px] leading-relaxed text-muted lg:col-span-5">
          {aboutParagraphs.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {aboutPillars.map((pillar, idx) => (
            <Reveal key={pillar.index} delay={idx * 0.05}>
              <div className="h-full rounded-2xl border border-line/80 bg-surface/80 p-5 transition-colors hover:border-line-bright">
                <span className="font-mono text-[11px] text-cyan-soft">{pillar.index}</span>
                <h3 className="mt-2 font-display text-xl text-ink">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {includeGallery && (
        <Reveal delay={0.1} className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
                Photography & Field Gallery
              </p>
              <p className="mt-1 text-sm text-muted">
                Asset placeholders reserved for approved personal, campus, and research photographs.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {galleryPlaceholders.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-dashed border-line-bright/80 bg-surface/50"
              >
                <div className={`flex ${slot.ratio} flex-col items-center justify-center gap-2 p-6 text-center`}>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-bright bg-card text-muted">
                    <Camera className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/85">
                    {slot.label}
                  </span>
                  <span className="font-mono text-[10px] text-dim">Image slot · {slot.id}</span>
                </div>
                <p className="border-t border-line/60 bg-card/40 px-4 py-2.5 text-xs text-dim">
                  {slot.caption}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      )}
    </section>
  );
}
