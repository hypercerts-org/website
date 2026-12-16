import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/ui/Button";
import { links, publication } from "@/lib/site";
import { CopyField } from "./CopyField";
import { SubscribeForm } from "./SubscribeForm";

/* Ways to follow the blog that don't tie a reader to one app: Bluesky, X, the
   RSS feed, and any AT Protocol reader that supports standard.site, by signing
   in (SubscribeForm). Pasting the publication's address (ReaderAddress) is
   offered only on /blog/subscribe. Two forms:
   `FollowSubscribe` (chips and a box that opens) and `FollowStrip` (one line of
   labels, whose panel opens over the page). Neither loads third-party code. */

const FOLLOW = [
  { label: "Bluesky", href: links.bluesky, Icon: BlueskyIcon, external: true },
  { label: "X", href: links.twitter, Icon: XIcon, external: true },
  { label: "RSS", href: "/blog/rss.xml", Icon: RssIcon, external: false },
] as const;

/* `surface` is the colour the block sits on: chips and the box take the other
   tone so they stand out from it. */
export function FollowSubscribe({
  surface = "panel",
  label,
  open,
  className = "",
}: {
  surface?: "panel" | "tone";
  label?: string;
  open?: boolean;
  className?: string;
}) {
  const chip = surface === "tone" ? "bg-panel hover:bg-canvas" : "bg-tone hover:bg-tone-2";
  const box = surface === "tone" ? "bg-panel" : "bg-canvas";
  return (
    <div className={className}>
      {label && <p className="t-label mb-3 text-ink-3">{label}</p>}
      <ul className="flex flex-wrap gap-2">
        {FOLLOW.map(({ label, href, Icon, external }) => (
          <li key={label}>
            <FollowLink
              href={href}
              external={external}
              className={`group inline-flex h-9 items-center gap-2 rounded-full px-4 text-[0.92rem] text-ink transition-colors ${chip}`}
            >
              <Icon className="size-[15px]" />
              {label}
            </FollowLink>
          </li>
        ))}
      </ul>
      <details open={open} className={`group/at mt-2 rounded-[var(--radius-card)] ${box}`}>
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-[var(--radius-card)] px-4 py-3 text-[0.92rem] text-ink [&::-webkit-details-marker]:hidden">
          <span className="inline-flex items-center gap-2">
            <AtIcon className="size-[15px]" />
            Subscribe on the Atmosphere
          </span>
          <Chevron className="size-4 text-ink-3 transition-transform duration-300 group-open/at:rotate-180 motion-reduce:transition-none" />
        </summary>
        <div className="px-4 pt-1 pb-4">
          <AtmosphereSteps onWhite={surface === "tone"} />
        </div>
      </details>
    </div>
  );
}

export function FollowStrip({ className = "" }: { className?: string }) {
  const item =
    "t-label inline-flex items-center gap-1.5 py-2 text-ink-2 transition-colors hover:text-ink";
  return (
    <div className={`relative flex w-full flex-wrap items-center gap-x-5 md:w-auto ${className}`}>
      {FOLLOW.map(({ label, href, Icon, external }) => (
        <FollowLink key={label} href={href} external={external} className={`group ${item}`}>
          <Icon className="size-[13px]" />
          {label}
        </FollowLink>
      ))}
      <details className="group/at">
        <summary className={`${item} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
          <AtIcon className="size-[13px]" />
          <span className="sr-only">Subscribe on the</span>
          Atmosphere
          <Chevron className="size-3.5 transition-transform duration-300 group-open/at:rotate-180 motion-reduce:transition-none" />
        </summary>
        <div className="absolute inset-x-0 top-full z-20 mt-2 rounded-[var(--radius-card)] bg-panel p-5 shadow-[0_12px_32px_-12px_rgba(18,18,17,0.25)] ring-1 ring-line md:left-auto md:w-[26rem]">
          <AtmosphereSteps onWhite />
        </div>
      </details>
    </div>
  );
}

/* `onWhite`: the box is white, so the handle field takes a tint to show. */
function AtmosphereSteps({ onWhite = false }: { onWhite?: boolean }) {
  return (
    <div className="space-y-5">
      <SubscribeForm onWhite={onWhite} />
      <p className="text-[0.88rem] leading-normal text-balance text-ink-2">
        New posts show up in readers such as Leaflet, Skyreader or Pckt.
      </p>
    </div>
  );
}

/* For readers who would rather add the blog in the reader they use than sign
   in here, or whose sign-in failed. Only on /blog/subscribe. */
export function ReaderAddress({ className = "" }: { className?: string }) {
  return (
    <div className={`space-y-4 ${className}`}>
      <h2 className="text-[1.05rem] tracking-[-0.01em] text-ink">Prefer to add the blog in your reader?</h2>
      <p className="text-[0.92rem] leading-relaxed text-ink-2">
        In any reader that supports{" "}
        <a
          href="https://standard.site"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink underline decoration-ink/25 underline-offset-[3px] hover:decoration-ink"
        >
          standard.site
          <ArrowUpRight className="ml-0.5 inline size-[0.8em] align-[-0.05em] opacity-60" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        , paste one of these:
      </p>
      <CopyField label="Publication URL" value={publication.url} />
      <CopyField label="Publication AT-URI" value={publication.uri} />
    </div>
  );
}

function FollowLink({
  href,
  external,
  className,
  children,
}: {
  href: string;
  external: boolean;
  className: string;
  children: ReactNode;
}) {
  if (!external) {
    return (
      <a href={href} type="application/rss+xml" className={className}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <ArrowUpRight className="size-[0.85em] opacity-60 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

/* Brand icons: Bluesky from Bootstrap Icons (MIT), as in the About page's
   links; X from Simple Icons (CC0). The @ and chevron follow Lucide (ISC). */
function BlueskyIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden>
      <path d="M3.468 1.948C5.303 3.325 7.276 6.118 8 7.616c.725-1.498 2.698-4.29 4.532-5.668C13.855.955 16 .186 16 2.632c0 .489-.28 4.105-.444 4.692-.572 2.04-2.653 2.561-4.504 2.246 3.236.551 4.06 2.375 2.281 4.2-3.376 3.464-4.852-.87-5.23-1.98-.07-.204-.103-.3-.103-.218 0-.081-.033.014-.102.218-.379 1.11-1.855 5.444-5.231 1.98-1.778-1.825-.955-3.65 2.28-4.2-1.85.315-3.932-.205-4.503-2.246C.28 6.737 0 3.12 0 2.632 0 .186 2.145.955 3.468 1.948" />
    </svg>
  );
}

function XIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

export function RssIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden>
      <circle cx="3.5" cy="12.5" r="1.5" />
      <path d="M2 7.2v1.9a4.9 4.9 0 0 1 4.9 4.9h1.9A6.8 6.8 0 0 0 2 7.2Z" />
      <path d="M2 3.4v1.9A8.7 8.7 0 0 1 10.7 14h1.9A10.6 10.6 0 0 0 2 3.4Z" />
    </svg>
  );
}

function AtIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
    </svg>
  );
}

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden>
      <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
