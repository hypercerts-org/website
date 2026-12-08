import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "@/components/ui/Button";
import { Label } from "@/components/ui/Section";

/* The building blocks of the long-form essay. One reading column, generous
   leading, and chapters that the sticky field on the right listens for. */

export function Chapter({
  id,
  index,
  label,
  title,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-chapter={id}
      aria-labelledby={`${id}-title`}
      className="mt-24 md:mt-36"
    >
      <Label index={index} className="reveal">
        {label}
      </Label>
      <h2 id={`${id}-title`} className="t-title reveal mt-6 max-w-[20ch] text-balance">
        {title}
      </h2>
      <div className="mt-8 md:mt-10">{children}</div>
    </section>
  );
}

export function P({ children, lead }: { children: ReactNode; lead?: boolean }) {
  return (
    <p
      className={`reveal max-w-[62ch] text-[1.09rem] leading-[1.72] tracking-[-0.003em] [&+&]:mt-5 ${
        lead ? "text-ink" : "text-ink-2"
      }`}
    >
      {children}
    </p>
  );
}

/* href: where the quote comes from. The attribution then links there. */
export function Quote({
  children,
  cite = "Holke Brammer, Founder and director",
  href,
}: {
  children: ReactNode;
  cite?: string;
  href?: string;
}) {
  return (
    <figure className="reveal my-12 max-w-[34ch] md:my-16">
      <blockquote className="t-statement relative text-ink" cite={href}>
        <span aria-hidden className="absolute -left-[0.55em] top-0 text-ink-3">
          &ldquo;
        </span>
        {children}&rdquo;
      </blockquote>
      <figcaption className="t-label mt-5 text-ink-3">
        {href ? (
          <Link
            href={href}
            className="group underline decoration-ink-3/40 underline-offset-[4px] transition-colors hover:text-ink hover:decoration-ink"
          >
            {cite}
            <ArrowRight className="ml-1.5 inline size-[1.1em] align-[-0.2em] opacity-70 transition-transform group-hover:translate-x-0.5" />
          </Link>
        ) : (
          cite
        )}
      </figcaption>
    </figure>
  );
}

/* A quiet frame for diagrams inside the essay. */
export function Figure({
  children,
  caption,
  className = "",
}: {
  children: ReactNode;
  caption?: ReactNode;
  className?: string;
}) {
  return (
    <figure className={`reveal my-10 md:my-12 ${className}`}>
      <div className="rounded-[18px] bg-[#f5f4f0] p-3 md:p-4">{children}</div>
      {caption ? <figcaption className="t-mono mt-3 px-1 text-[0.74rem] text-ink-3">{caption}</figcaption> : null}
    </figure>
  );
}
