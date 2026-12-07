"use client";

import { SEAL_INNER, SEAL_MID, SEAL_OUTER } from "@/components/brand/seal-paths";

/* Replaces the root layout when it fails, so it carries its own styles:
   the site's stylesheet and fonts may be what broke. */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  if (process.env.NODE_ENV === "development") {
    console.error("GlobalError:", error.message);
  }

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          padding: 10,
          boxSizing: "border-box",
          display: "flex",
          background: "#f1f0eb",
          color: "#121211",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
        }}
      >
        <main
          style={{
            position: "relative",
            flex: 1,
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
            borderRadius: 22,
            background: "#ffffff",
            padding: "clamp(22px, 4.4vw, 64px)",
          }}
        >
          <svg
            viewBox="30 30 280 280"
            aria-hidden
            style={{
              position: "absolute",
              right: "-12%",
              top: "50%",
              width: "min(60vw, 620px)",
              transform: "translateY(-50%)",
              color: "#0c7a5e",
              opacity: 0.18,
            }}
          >
            {[SEAL_OUTER, SEAL_MID, SEAL_INNER].map((d, i) => (
              <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth={1.2} vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <div style={{ position: "relative", maxWidth: 560 }}>
            <p
              style={{
                margin: 0,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: 12,
                letterSpacing: "0.02em",
                textTransform: "uppercase",
                color: "#5f5e59",
              }}
            >
              Error
            </p>
            <h1
              style={{
                margin: "28px 0 0",
                fontSize: "clamp(2.2rem, 4.3vw, 4rem)",
                lineHeight: 1.02,
                letterSpacing: "-0.034em",
                fontWeight: 420,
              }}
            >
              Something went wrong
            </h1>
            <p style={{ margin: "24px 0 0", fontSize: "1.15rem", lineHeight: 1.5, color: "#5f5e59" }}>
              An unexpected error occurred. Please try again.
            </p>
            {process.env.NODE_ENV === "development" && error.message ? (
              <p
                style={{
                  margin: "20px 0 0",
                  padding: "12px 16px",
                  borderRadius: 12,
                  background: "#fbeee9",
                  color: "#a3331a",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                  fontSize: 13,
                }}
              >
                {error.message}
              </p>
            ) : null}
            <button
              type="button"
              onClick={reset}
              style={{
                marginTop: 40,
                height: 44,
                padding: "0 20px",
                border: "none",
                borderRadius: 999,
                background: "#121211",
                color: "#ffffff",
                fontSize: "0.98rem",
                cursor: "pointer",
              }}
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
