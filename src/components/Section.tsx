import type { ReactNode } from "react";

/** A titled block of the page. */
export function Section({
  id,
  heading,
  children,
}: {
  id: string;
  heading: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mt-20 scroll-mt-16 first:mt-0 lg:mt-28 lg:scroll-mt-24"
    >
      <h2
        id={`${id}-title`}
        className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-mute"
      >
        <span aria-hidden="true" className="h-px w-5 bg-signal" />
        {heading}
      </h2>
      {children}
    </section>
  );
}
