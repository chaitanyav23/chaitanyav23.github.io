'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { heroTerminalLines } from '@/content/profile';

interface HeroTerminalProps {
  activeReadout?: { cmd: string; out: string } | null;
}

export function HeroTerminal({ activeReadout }: HeroTerminalProps) {
  const shouldReduce = useReducedMotion();
  const [lineIndex, setLineIndex] = useState(shouldReduce ? heroTerminalLines.length : 0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (activeReadout) {
      setLineIndex(heroTerminalLines.length);
    }
  }, [activeReadout]);

  useEffect(() => {
    if (shouldReduce) {
      setLineIndex(heroTerminalLines.length);
      return;
    }
    if (lineIndex >= heroTerminalLines.length) return;

    const currentCmd = heroTerminalLines[lineIndex].cmd;
    const timer = window.setTimeout(
      () => {
        if (charIndex < currentCmd.length) {
          setCharIndex((c) => c + 1);
        } else {
          setLineIndex((l) => l + 1);
          setCharIndex(0);
        }
      },
      charIndex < currentCmd.length ? 48 : 340,
    );

    return () => window.clearTimeout(timer);
  }, [lineIndex, charIndex, shouldReduce]);

  return (
    <div className="overflow-hidden rounded-2xl border border-line-bright/70 bg-surface/92 shadow-card backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-line/80 bg-card/80 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-warn/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-ok/60" />
        </div>
        <span className="font-mono text-[11px] text-dim">chaitanya@iitk:~</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-cyan-soft/80">
          {activeReadout ? 'key-event' : 'session'}
        </span>
      </div>

      <div className="min-h-[206px] space-y-2.5 p-4 font-mono text-[12px] leading-relaxed sm:p-5 sm:text-[12.5px]">
        {heroTerminalLines.map((line, i) => {
          const done = i < lineIndex;
          const typing = i === lineIndex && !shouldReduce;
          if (!done && !typing) return null;

          return (
            <div key={line.cmd}>
              <div className="flex items-center gap-2 text-ink">
                <span className="select-none text-cyan-accent">$</span>
                <span>
                  {done ? line.cmd : line.cmd.slice(0, charIndex)}
                  {typing && (
                    <span className="caret-blink ml-0.5 inline-block h-3.5 w-[7px] translate-y-[2px] bg-cyan-accent" />
                  )}
                </span>
              </div>
              {done && (
                <p className="mt-0.5 pl-4 text-muted">{line.out}</p>
              )}
            </div>
          );
        })}

        {lineIndex >= heroTerminalLines.length && (
          <div className="border-t border-line/60 pt-2.5">
            {activeReadout ? (
              <>
                <div className="flex items-center gap-2 text-ink">
                  <span className="select-none text-indigo-accent">›</span>
                  <span className="text-cyan-soft">{activeReadout.cmd}</span>
                </div>
                <p className="mt-0.5 pl-4 text-ink/90">{activeReadout.out}</p>
              </>
            ) : (
              <div className="flex items-center gap-2 text-dim">
                <span className="select-none text-cyan-accent">$</span>
                <span>press any deck key or physical key to inspect…</span>
                <span className="caret-blink inline-block h-3.5 w-[7px] translate-y-[1px] bg-cyan-accent/80" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
