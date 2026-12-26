'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/content/profile';
import { HeroTerminal } from './HeroTerminal';
import { InteractiveKeyboard } from './InteractiveKeyboard';

export function HeroSection() {
  const shouldReduce = useReducedMotion();
  const [readout, setReadout] = useState<{ cmd: string; out: string } | null>(null);

  const fadeUp = (delay: number) =>
    shouldReduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.19, 0.78, 0.25, 1] as const },
        };

  return (
    <section className="relative mx-auto max-w-6xl px-5 pb-20 pt-32 sm:px-8 sm:pt-36 lg:pb-24 lg:pt-40">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial identity column */}
        <div className="lg:col-span-7">
          <motion.div
            {...fadeUp(0.05)}
            className="inline-flex items-center gap-2 rounded-full border border-line-bright/70 bg-surface/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-soft"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-accent" aria-hidden="true" />
            {profile.role} · {profile.shortInstitution} ’{profile.graduationYear.slice(-2)}
          </motion.div>

          <motion.h1
            {...fadeUp(0.12)}
            className="mt-6 font-display text-[3.1rem] font-medium leading-[1.02] tracking-[-0.03em] text-ink sm:text-[4.4rem] lg:text-[5rem]"
          >
            {profile.firstName}
            <br />
            {profile.lastName}
            <span className="text-cyan-accent">.</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            Building intelligent,{' '}
            <span className="font-display italic text-ink">evidence-grounded systems</span>{' '}
            across speech AI, multimodal ML, financial document intelligence, and scientific computing.
          </motion.p>

          <motion.p
            {...fadeUp(0.26)}
            className="mt-4 font-mono text-[12px] tracking-[0.04em] text-dim"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            {...fadeUp(0.32)}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href="/projects/"
              className="group inline-flex items-center gap-2 rounded-full bg-cyan-accent px-5 py-2.5 text-sm font-semibold text-midnight transition-all hover:bg-cyan-soft hover:shadow-glow"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/research/"
              className="group inline-flex items-center gap-2 rounded-full border border-indigo-accent/45 bg-indigo-accent/10 px-5 py-2.5 text-sm font-medium text-indigo-soft transition-all hover:border-cyan-accent/55 hover:text-ink"
            >
              <span>Research Paper</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Link>
          </motion.div>

          <motion.div
            {...fadeUp(0.38)}
            className="mt-7 flex flex-wrap items-center gap-5 text-sm text-muted"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-soft"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-soft"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-cyan-soft"
            >
              <Mail className="h-4 w-4" />
              <span>{profile.email}</span>
            </a>
          </motion.div>
        </div>

        {/* Right interactive terminal + keyboard column */}
        <motion.div
          {...fadeUp(0.22)}
          className="flex flex-col gap-4 lg:col-span-5"
        >
          <HeroTerminal activeReadout={readout} />
          <InteractiveKeyboard onKeyReadout={setReadout} />
        </motion.div>
      </div>
    </section>
  );
}
