import type { ReactNode } from "react";
import { Seal } from "@/components/brand/Logo";
import { Label } from "@/components/ui/Section";
import { GradientField, type GradientPreset } from "@/components/visual/GradientField";

/* A calm, single-message page: the message on white, and a colour field
   with the seal beside it. Used for 404s, errors and notices. */
export function NoticePanel({
  label,
  index = "00",
  title,
  children,
  actions,
  preset = "canopy",
  still = false,
  titleId = "notice-title",
}: {
  label: ReactNode;
  index?: string;
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  preset?: GradientPreset;
  still?: boolean;
  titleId?: string;
}) {
  const light = preset === "dawn" || preset === "meadow";
  return (
    <section className="frame mt-[var(--gutter)]" aria-labelledby={titleId}>
      <div className="grid gap-[var(--gutter)] lg:min-h-[min(calc(100svh-56px-var(--gutter)*3),780px)] lg:grid-cols-12">
        <div className="panel panel-pad flex min-h-[460px] flex-col lg:col-span-7 lg:min-h-0">
          <Label index={index} className="rise">
            {label}
          </Label>
          <div className="my-auto pt-16 lg:pt-10">
            <h1 id={titleId} className="t-display rise max-w-[16ch]" style={{ ["--d" as string]: "60ms" }}>
              {title}
            </h1>
            {children ? (
              <div className="rise mt-7 max-w-[54ch]" style={{ ["--d" as string]: "120ms" }}>
                {children}
              </div>
            ) : null}
          </div>
          {actions ? (
            <div
              className="rise mt-12 flex flex-wrap gap-2 max-sm:[&>a]:h-auto max-sm:[&>a]:min-h-12 max-sm:[&>a]:max-w-full max-sm:[&>a]:whitespace-normal max-sm:[&>a]:py-3"
              style={{ ["--d" as string]: "180ms" }}
            >
              {actions}
            </div>
          ) : null}
        </div>
        <div className="panel grain relative hidden min-h-[360px] overflow-hidden md:block lg:col-span-5 lg:min-h-0" aria-hidden>
          <GradientField preset={preset} seed={7} speed={0.5} still={still} />
          <Seal
            className={`seal-spin absolute left-1/2 top-1/2 w-[78%] max-w-[520px] -translate-x-1/2 -translate-y-1/2 ${
              light ? "text-ink/[0.08]" : "text-white/[0.16]"
            }`}
            layers={3}
          />
        </div>
      </div>
    </section>
  );
}
