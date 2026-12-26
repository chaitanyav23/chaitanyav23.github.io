'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { withBasePath } from '@/lib/paths';

interface DiagramFrameProps {
  src: string;
  alt: string;
  caption?: string;
  compact?: boolean;
}

export function DiagramFrame({ src, alt, caption, compact = false }: DiagramFrameProps) {
  const [expanded, setExpanded] = useState(false);
  const resolved = withBasePath(src);

  return (
    <>
      <figure className="overflow-hidden rounded-2xl border border-line/85 bg-[#090F1C] shadow-card">
        <div className="relative group">
          <img
            src={resolved}
            alt={alt}
            loading="eager"
            className={compact ? 'h-auto w-full object-contain p-2' : 'h-auto w-full object-contain p-3 sm:p-4'}
          />
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label={`Expand visual: ${alt}`}
            className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-line-bright/80 bg-surface/90 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted opacity-90 backdrop-blur-md transition-all hover:border-cyan-accent/60 hover:text-cyan-soft sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
          >
            <Maximize2 className="h-3 w-3" />
            <span>Expand</span>
          </button>
        </div>
        {caption && (
          <figcaption className="border-t border-line/60 bg-surface/70 px-4 py-2.5 text-xs leading-relaxed text-muted">
            {caption}
          </figcaption>
        )}
      </figure>

      <AnimatePresence>
        {expanded && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/92 p-4 backdrop-blur-md sm:p-8"
            onClick={() => setExpanded(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-6xl overflow-auto rounded-2xl border border-line-bright bg-surface p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Close expanded view"
                className="sticky float-right right-2 top-2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-bright bg-elevated text-ink hover:border-cyan-accent hover:text-cyan-soft"
              >
                <X className="h-4 w-4" />
              </button>
              <img src={resolved} alt={alt} className="mx-auto h-auto max-h-[80vh] w-full object-contain" />
              {caption && (
                <p className="mt-3 text-center text-xs text-muted">{caption}</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
