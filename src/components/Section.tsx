import type { ReactNode } from 'react';

/** A page section with a numbered label in the left column on large screens. */
export default function Section({ id, index, label, children, className = '' }: { id?: string; index: string; label: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`border-t border-line ${className}`}>
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[12rem_1fr] lg:gap-12">
        <p className="eyebrow pt-1">
          <span className="text-accent">{index}</span> — {label}
        </p>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
