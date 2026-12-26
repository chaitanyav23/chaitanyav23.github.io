'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Subtle animated technical grid + desktop cursor-responsive ambient glow & fine reticle.
 * Automatically disabled on touch devices (coarse pointers) and reduced-motion preferences.
 */
export function AmbientField() {
  const shouldReduce = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!finePointer || shouldReduce) return;
    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight * 0.25;
    let cx = tx;
    let cy = ty;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const tick = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${cx - 320}px, ${cy - 320}px, 0)`;
      }
      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${tx - 11}px, ${ty - 11}px, 0)`;
        reticleRef.current.style.opacity = '1';
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, [finePointer, shouldReduce]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Subtle coordinate grid */}
      <div className="grid-backdrop grid-drift absolute inset-0 opacity-90" />

      {/* Restrained static ambient washes */}
      <div className="absolute -top-48 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-indigo-deep/[0.11] blur-[120px]" />
      <div className="absolute right-[-120px] top-[35%] h-[420px] w-[420px] rounded-full bg-cyan-deep/[0.08] blur-[110px]" />

      {/* Desktop cursor-responsive radial wash */}
      {finePointer && !shouldReduce && (
        <>
          <div
            ref={glowRef}
            className="absolute left-0 top-0 h-[640px] w-[640px] rounded-full opacity-70 will-change-transform"
            style={{
              background:
                'radial-gradient(circle, rgba(34,211,238,0.085) 0%, rgba(129,140,248,0.045) 35%, transparent 70%)',
            }}
          />
          <div
            ref={reticleRef}
            className="fixed left-0 top-0 z-40 h-[22px] w-[22px] rounded-full border border-cyan-accent/35 opacity-0 transition-opacity duration-300 will-change-transform"
          >
            <span className="absolute left-1/2 top-1/2 h-[2px] w-[2px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-accent/70" />
          </div>
        </>
      )}
    </div>
  );
}
