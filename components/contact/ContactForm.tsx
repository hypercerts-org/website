"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";

type State = "idle" | "submitting" | "success" | "error";

const TOPICS = ["Funding", "A platform or network", "Building", "Something else"] as const;

const FALLBACK_ERROR = "Your message could not be sent. Please try again.";

const field =
  "block w-full rounded-[12px] border border-line bg-[#f7f6f2] px-4 text-[1rem] text-ink placeholder:text-ink-3 transition-[border-color,background-color,box-shadow] duration-200 hover:border-line-2 focus:border-accent focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/12 disabled:opacity-60";

export function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const [topic, setTopic] = useState<string>("");
  const successRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);

  // The form is disabled while sending, which drops focus to the page.
  // Put it on the outcome instead, so keyboard and screen reader users land there.
  useEffect(() => {
    if (state === "success") successRef.current?.focus();
    if (state === "error") errorRef.current?.focus();
  }, [state]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "submitting") return;
    setState("submitting");
    setError("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const message = String(data.get("message") ?? "");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          organization: data.get("organization"),
          // The topic travels as the first line of the message.
          message: topic ? `About: ${topic}\n\n${message}` : message,
          website: data.get("website"),
        }),
      });

      const result = (await response.json().catch(() => null)) as {
        error?: unknown;
        message?: unknown;
      } | null;

      if (!response.ok) {
        let msg = FALLBACK_ERROR;
        if (response.status === 429) {
          msg = "Too many attempts. Please wait a few minutes and try again.";
        } else if (typeof result?.error === "string") {
          msg = result.error;
        } else if (
          result?.error &&
          typeof result.error === "object" &&
          "message" in result.error &&
          typeof result.error.message === "string"
        ) {
          msg = result.error.message;
        } else if (typeof result?.message === "string") {
          msg = result.message;
        }
        setError(msg);
        setState("error");
        return;
      }

      form.reset();
      setTopic("");
      setState("success");
    } catch {
      // The request never got an answer: the network failed, or a blocker
      // stopped the bot check's script, which then refuses the request.
      setError(FALLBACK_ERROR);
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="flex min-h-[520px] flex-col justify-between rounded-[18px] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(11,59,46,0.45)] sm:p-9">
        <div ref={successRef} role="status" tabIndex={-1} className="outline-none">
          <p className="t-label flex items-center gap-2 text-ink-2">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden />
            Message sent
          </p>
          <p className="t-title mt-8 max-w-[14ch]">
            Thank you. <span className="tone-2">We&rsquo;ll be in touch</span>
          </p>
          <p className="t-body mt-6 max-w-[40ch] text-ink-2">
            Your note is on its way to the Hypercerts team. If it&rsquo;s your first message today, a
            confirmation is on its way to your inbox too.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-10 inline-flex h-11 items-center self-start rounded-full bg-tone px-5 text-[0.98rem] text-ink transition-colors hover:bg-tone-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  const busy = state === "submitting";

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[18px] bg-white p-6 shadow-[0_30px_80px_-30px_rgba(11,59,46,0.45)] sm:p-9"
    >
      <fieldset disabled={busy}>
        <legend className="t-small text-ink-2">I&rsquo;m here about</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {TOPICS.map((t) => {
            const on = topic === t;
            return (
              <label
                key={t}
                className={`relative inline-flex h-10 cursor-pointer items-center rounded-full px-4 text-[0.95rem] transition-colors duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent has-[:focus-visible]:ring-offset-2 ${
                  on ? "bg-ink text-white" : "bg-[#f1f0eb] text-ink hover:bg-tone"
                }`}
              >
                <input
                  type="radio"
                  name="topic"
                  value={t}
                  checked={on}
                  onChange={() => setTopic(t)}
                  onClick={() => on && setTopic("")}
                  className="sr-only"
                />
                {t}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field label="Name">
          {(id) => (
            <input id={id} name="name" type="text" autoComplete="name" maxLength={100} disabled={busy} className={`${field} h-12`} />
          )}
        </Field>
        <Field label="Email" required>
          {(id) => (
            <input
              id={id}
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              disabled={busy}
              className={`${field} h-12`}
            />
          )}
        </Field>
      </div>

      <Field label="Organization" className="mt-5">
        {(id) => (
          <input
            id={id}
            name="organization"
            type="text"
            autoComplete="organization"
            maxLength={150}
            disabled={busy}
            className={`${field} h-12`}
          />
        )}
      </Field>

      <Field label="What would you like to explore?" required className="mt-5">
        {(id) => (
          <textarea
            id={id}
            name="message"
            rows={6}
            maxLength={4900}
            required
            disabled={busy}
            placeholder="Your funding program, network, platform, or what you want to build."
            className={`${field} min-h-44 resize-y py-3 leading-relaxed`}
          />
        )}
      </Field>

      {/* Honeypot: hidden from people, filled in by bots. */}
      <input className="hidden" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {error ? (
        <p
          ref={errorRef}
          role="alert"
          tabIndex={-1}
          className="mt-5 scroll-mt-24 rounded-[12px] bg-[#fbeee9] px-4 py-3 text-[0.95rem] text-[#a3331a] outline-none"
        >
          {error} You can also email us at{" "}
          <a href="mailto:team@hypercerts.org" className="underline underline-offset-4">
            team@hypercerts.org
          </a>
          .
        </p>
      ) : null}

      <div className="mt-7 flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="t-small max-w-[36ch] text-ink-3">
          We use these details to answer you and to confirm that your message arrived.{" "}
          <Link href="/privacy" className="underline decoration-ink/20 underline-offset-4 hover:text-ink">
            Privacy
          </Link>
        </p>
        <button
          type="submit"
          disabled={busy}
          className="group inline-flex h-[3.25rem] items-center gap-2 whitespace-nowrap rounded-full bg-ink px-6 text-[1.05rem] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-[background-color,transform] duration-300 hover:bg-[#2a2a27] active:scale-[0.98] disabled:cursor-progress disabled:opacity-80"
        >
          {busy ? (
            <>
              <span className="size-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none" aria-hidden />
              Sending
            </>
          ) : (
            <>
              Send message
              <svg viewBox="0 0 16 16" fill="none" className="size-[0.95em] opacity-70 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden>
                <path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  required,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  className?: string;
  children: (id: string) => ReactNode;
}) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="t-small mb-2 flex items-baseline gap-1.5 text-ink-2">
        {label}
        {required ? (
          <span className="text-accent" aria-hidden>
            *
          </span>
        ) : (
          <span className="t-mono text-[0.7rem] text-ink-3">optional</span>
        )}
      </label>
      {children(id)}
    </div>
  );
}
