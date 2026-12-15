# Working on hypercerts.org

The website of the Hypercerts Foundation. Claude Code, Codex, Cursor and other agents read this file first.

## Start here

- `README.md`: pages, commands, deploys, environment, analytics, the blog.
- `DESIGN.md`: the design system and the **copy rules** (no em dashes, no periods on headings, approved numbers, present tense only for what is live).
- Brand and team rules: the "01 Operational Handbook" in Linear (Non-Technical team). For example: Hypercerts is the protocol and its records, the Hypercerts Foundation is the organization, and Certified is the accounts and services.
- Current state, open decisions and where everything lives: "hypercerts.org v2: status and handoff" in Linear (Tech team): https://linear.app/hypercerts/document/hypercertsorg-v2-status-and-handoff-c6cfec399a7b

## Rules

- **`main` is production.** Every merge deploys hypercerts.org. Branch from `main`, open a pull request, and leave merging to a person. Never merge, and never deploy to production yourself (`vercel deploy --prod`, promote).
- **Before a pull request:** `pnpm lint`, `pnpm test`, `pnpm build`, and look at every changed page at 390 and 1440 pixels wide.
- **Copy:** propose changes to site copy one at a time, with the current and the proposed text, and wait for a yes. Don't invent numbers or claims; use the approved ones in `DESIGN.md`.
- **Legal pages** (`/terms`, `/privacy`, `/imprint`) are drafts under legal review. Change them only when asked, and say what changed.
- **When a page's headline or hero changes,** render its link preview card again (`DESIGN.md`, "Link preview cards").
- **Secrets:** never commit `.env.local` or any key. The variables are listed in `README.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
