import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "solid" | "soft" | "ghost" | "light" | "outline-light";

const styles: Record<Variant, string> = {
  solid:
    "bg-ink text-white hover:bg-[#2a2a27] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]",
  soft: "bg-tone text-ink hover:bg-tone-2",
  ghost: "text-ink hover:bg-ink/5",
  light: "bg-white text-ink hover:bg-white/85 shadow-[0_1px_2px_rgba(0,0,0,0.06)]",
  "outline-light":
    "text-white ring-1 ring-inset ring-white/30 hover:bg-white/10 hover:ring-white/50",
};

export function Button({
  href,
  children,
  variant = "solid",
  size = "md",
  external,
  className = "",
  arrow,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  external?: boolean;
  className?: string;
  arrow?: boolean;
}) {
  const sizes = {
    sm: "h-9 px-4 text-[0.92rem]",
    md: "h-11 px-5 text-[0.98rem]",
    lg: "h-[3.25rem] px-6 text-[1.05rem]",
  };
  const cls = `group inline-flex items-center gap-2 whitespace-nowrap rounded-full font-[450] tracking-[-0.01em] transition-[background-color,box-shadow,color,transform] duration-300 ease-[var(--ease-soft)] active:scale-[0.98] ${sizes[size]} ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {external ? (
        <>
          <ArrowUpRight className="size-[0.95em] opacity-70 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" />
          <span className="sr-only">(opens in a new tab)</span>
        </>
      ) : arrow ? (
        <ArrowRight className="size-[0.95em] opacity-70 transition-transform duration-300 group-hover:translate-x-0.5" />
      ) : null}
    </>
  );
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TextLink({
  href,
  children,
  external,
  className = "",
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  const cls = `group inline-flex items-center gap-1.5 text-ink underline decoration-ink/25 decoration-1 underline-offset-[5px] transition-colors hover:decoration-ink ${className}`;
  if (external)
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        <ArrowUpRight className="size-[0.85em] opacity-60" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {children}
      <ArrowRight className="size-[0.85em] opacity-60 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
