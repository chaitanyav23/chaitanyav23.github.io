import Link from 'next/link';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, profile } from '@/content/profile';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line/80 bg-surface/50">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-cyan-accent/35 bg-elevated font-mono text-xs text-cyan-soft">
                {profile.monogram}
              </span>
              <div>
                <p className="font-display text-xl text-ink">{profile.name}</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {profile.role}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {profile.degree} · {profile.shortInstitution}, expected graduation{' '}
              {profile.graduationYear}.
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted transition-colors hover:text-cyan-soft"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-cyan-soft"
                >
                  <Mail className="h-4 w-4 text-cyan-accent" />
                  <span>{profile.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-cyan-soft"
                >
                  <Github className="h-4 w-4 text-indigo-accent" />
                  <span>github.com/chaitanyav23</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-cyan-soft"
                >
                  <Linkedin className="h-4 w-4 text-indigo-accent" />
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line/60 pt-6 font-mono text-[11px] text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. All figures grounded in documented sources.</p>
          <p>{profile.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
