import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  as?: 'h1' | 'h2';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  as = 'h2',
}: SectionHeadingProps) {
  const Tag = as;
  return (
    <div className={cn('max-w-3xl', className)}>
      <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-soft">
        <span className="h-px w-6 bg-cyan-accent/70" aria-hidden="true" />
        {eyebrow}
      </p>
      <Tag className="mt-3 font-display text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
        {title}
      </Tag>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-[17px]">
          {description}
        </p>
      )}
    </div>
  );
}
