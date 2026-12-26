import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-soft">404</p>
      <h1 className="mt-3 font-display text-5xl font-medium text-ink">Page not found.</h1>
      <p className="mt-4 text-sm text-muted sm:text-base">
        The route you requested does not exist in this static portfolio export.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-accent px-5 py-2.5 text-sm font-semibold text-midnight transition-colors hover:bg-cyan-soft"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return Home</span>
      </Link>
    </section>
  );
}
