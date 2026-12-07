"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/brand/Logo";
import { ArrowRight, ArrowUpRight } from "@/components/ui/Button";
import { links, primaryNav } from "@/lib/site";

/*
  The pathname is URL data, so it is read in a small wrapper that the layout
  puts inside <Suspense>. The static shell renders HeaderBar with no active
  item; the real pathname streams in right after.
*/
export function Header() {
  return <HeaderBar pathname={usePathname()} />;
}

export function HeaderBar({ pathname }: { pathname: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Close the menu when the route changes (adjusting state during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      // Keep Tab inside the open menu and its toggle.
      if (e.key === "Tab" && menuRef.current && buttonRef.current) {
        const items = [
          buttonRef.current,
          ...menuRef.current.querySelectorAll<HTMLElement>("a[href], button"),
        ];
        const i = items.indexOf(document.activeElement as HTMLElement);
        const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : i === items.length - 1 ? 0 : i + 1;
        e.preventDefault();
        items[next].focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    // Everything behind the menu is out of reach while it is open.
    const behind = document.querySelectorAll<HTMLElement>("body > a, main, footer");
    behind.forEach((el) => el.setAttribute("inert", ""));
    // Focus the panel itself, so screen readers land in the menu without a
    // focus ring jumping onto the first link after a tap.
    menuRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      behind.forEach((el) => el.removeAttribute("inert"));
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 frame pt-[var(--gutter)]">
      <div
        className={`relative mx-auto flex h-14 items-center justify-between rounded-[18px] pl-4 pr-2 transition-[background-color,box-shadow,backdrop-filter] duration-500 md:pl-5 ${
          scrolled || open
            ? "bg-[rgba(250,250,247,0.78)] shadow-[0_0_0_1px_rgba(18,18,17,0.06),0_8px_30px_-12px_rgba(18,18,17,0.18)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-transparent"
        }`}
      >
        <Link href="/" className="relative z-10 flex items-center rounded-md" aria-label="Hypercerts home">
          <Wordmark className="h-[24px] md:h-[26px]" />
        </Link>

        <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[0.95rem] tracking-[-0.01em] transition-colors ${
                    isActive(item.href) ? "text-ink" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {item.label}
                  {isActive(item.href) ? (
                    <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-ink" aria-hidden />
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative z-10 flex items-center gap-1.5">
          <a
            href={links.docs}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 rounded-full px-3.5 py-2 text-[0.95rem] text-ink-2 transition-colors hover:text-ink sm:inline-flex"
          >
            Docs <ArrowUpRight className="size-3.5 opacity-60" /><span className="sr-only">(opens in a new tab)</span>
          </a>
          <Link
            href="/contact"
            className="hidden h-10 items-center rounded-full bg-ink px-4.5 text-[0.95rem] text-white transition-colors hover:bg-[#2a2a27] sm:inline-flex"
          >
            Get in touch
          </Link>
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-[18px]" aria-hidden>
              <span
                className={`absolute left-0 h-[1.5px] w-full rounded bg-current transition-transform duration-300 ${
                  open ? "top-[5px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-full rounded bg-current transition-transform duration-300 ${
                  open ? "top-[5px] -rotate-45" : "top-[10px]"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="fixed inset-x-[var(--gutter)] top-[calc(56px+var(--gutter)*2)] bottom-[var(--gutter)] z-40 overflow-y-auto rounded-[var(--radius-panel)] bg-panel p-6 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.3)] outline-none lg:hidden"
      >
        <nav aria-label="Mobile" className="flex min-h-full flex-col">
          <ul className="flex flex-col">
            {primaryNav.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex items-center justify-between py-4 text-[1.6rem] tracking-[-0.025em]"
                >
                  {item.label}
                  {isActive(item.href) ? <span className="size-2 rounded-full bg-accent" aria-hidden /> : null}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-2">
            <Link href="/contact" className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-white">
              Get in touch
            </Link>
            <a
              href={links.docs}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-1.5 rounded-full bg-tone px-5"
            >
              Docs <ArrowUpRight className="size-3.5 opacity-60" /><span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <div className="min-h-8 flex-1" aria-hidden />
          <Link
            href={links.maEarthCase}
            className="relative block overflow-hidden rounded-[16px] p-5 pt-16 text-white"
            style={{
              background:
                "radial-gradient(120% 90% at 10% 100%, #062a20 0%, transparent 60%), radial-gradient(90% 80% at 90% 0%, #b5e07a 0%, transparent 55%), #0e6a50",
            }}
          >
            <span className="t-label text-white/75">In production</span>
            <span className="mt-2 block text-[1.15rem] leading-snug tracking-[-0.02em]">
              Almost $2.2M to 201 nature projects with Ma Earth
            </span>
            <span className="mt-3 inline-flex items-center gap-1.5 text-[0.9rem] text-white/85">
              Read the case study <ArrowRight className="size-3" />
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
