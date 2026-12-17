# hypercerts.org

The website of the Hypercerts Foundation: open infrastructure for funding valuable work.

This is the second version of the site. It tells one story across a few pages: the problem (valuable work is funded in closed rooms), the idea (records that any app can read, owned by whoever wrote them), how Hypercerts and Certified fit together, proof from Ma Earth, the move beyond funding with Good Market, and the plan.

## Pages

| Route | What it is for |
|---|---|
| `/` | The whole story in one scroll, with a way in for each audience |
| `/vision` | The long-form direction: why, what we build, the plan, who we are |
| `/protocol` | For builders: Hypercerts vs Certified, the record types, four ways to connect, status |
| `/funders` | For foundations, re-granters and donor collectives |
| `/platforms` | For funding platforms, directories, maps and networks |
| `/about` | The Foundation, team, collaborators and origins |
| `/blog`, `/blog/[slug]` | Posts from the Foundation's Leaflet publication, read live from AT Protocol |
| `/contact` | Contact form (Resend) and FAQ |
| `/privacy`, `/terms`, `/imprint` | Legal |

Not in the navigation:

| Route | What it is for |
|---|---|
| `/docs/...` | Old documentation links. `/docs` itself redirects to docs.hypercerts.org; deeper paths show a notice that links onward (not indexed). Files in `public/docs/`, such as the introduction deck, are served first |
| `/v1-retired` | Where the retired v1 app sends its visitors: app.hypercerts.org and testnet.hypercerts.org redirect here (a Cloudflare rule) |
| `/lab/infrastructure` | Unlisted sketches for an infrastructure diagram. Not linked, not in the sitemap, not indexed |
| `/blog-image/[cid]` | Blog images (see [Blog](#blog)) |
| `/blog/subscribe`, `/oauth-client-metadata.json` | Subscribing to the blog with an AT Protocol account (see [Blog](#blog)). Not indexed |
| `/.well-known/site.standard.publication/blog` | The publication's AT-URI, for [standard.site verification](https://standard.site/docs/verification/) once the publication record's `url` is `https://hypercerts.org/blog` (see [Blog](#blog)). Not indexed. `/blog/rss` and `/blog/atom`, Leaflet's feed paths, redirect to `/blog/rss.xml` |
| `/two-pager`, `/technical-one-pager` | The Foundation's two-pager and technical one-pager: their pages and the PDF (see [Documents](#documents)). The links Holke sends; in the sitemap and `llms.txt`, linked from nowhere else on the site. The blog post of 18 November 2026 ([`/blog/3n2lw7wlfns2s`](https://hypercerts.org/blog/3n2lw7wlfns2s)) is a dated copy of the two-pager's text; both stay in search |
| `/two-pager.pdf`, `/technical-one-pager.pdf` | Redirect to the current version's PDF |

`/blog/rss.xml`, `sitemap.xml`, `robots.txt` and `llms.txt` are generated or served from `public/`. Redirects (old docs, the Ma Earth case study, retired preview cards, the documents' PDFs) are in `next.config.ts`.

## Develop

Node 24 and pnpm (the version in `packageManager`).

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
pnpm lint
pnpm test
```

Next.js 16.5 (App Router, `cacheComponents`), React 19, Tailwind CSS 4. Next.js APIs in this version differ from older releases: read the bundled docs in `node_modules/next/dist/docs/` before changing framework code (see `AGENTS.md`).

### Environment

| Variable | Used by |
|---|---|
| `RESEND_API_KEY` | Contact form delivery |
| `RESEND_FROM_EMAIL` | Sender for contact emails. Defaults to `Hypercerts <no-reply@hypercerts.org>`; in production, use a subdomain verified in Resend, such as `no-reply@notify.hypercerts.org`, so mail the public can trigger doesn't share a sender with the main domain |
| `CONTACT_TO_EMAIL` | Inbox that receives contact messages. Defaults to `team@hypercerts.org` |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Upstash Redis, set by the Vercel Marketplace integration for Production, Preview and Development. Holds only the counters for the confirmation limits below. Without them no confirmation is sent, since nothing could limit it; messages still reach the team |
| `CONTACT_CONFIRMATION_DAILY_CAP` | Most confirmations the whole site sends per UTC day. Defaults to `100` |
| `PLAUSIBLE_SCRIPT_URL` | Analytics script to proxy. Defaults to the Foundation's script on analytics.hypercerts.org. Setting it also turns analytics on outside production |

The contact form mails the team, with the visitor's address as `Reply-To`, and sends the visitor a fixed-text confirmation that repeats nothing they typed. Anyone can type any address, so the confirmation has these limits:

- **One per mailbox per 24 hours:** a Resend idempotency key per mailbox, with letter case, `+tag` and Gmail dots folded.
- **Only for visitors [Vercel BotID](https://vercel.com/docs/botid) passes:** an invisible check in the browser (`instrumentation-client.ts`). Other requests still reach the team, marked `[Flagged as automated]`. BotID's server check needs the project's OIDC token setting.
- **Five per client per 24 hours:** per IP address, or per /64 network for IPv6, as Vercel reports it in `x-real-ip`.
- **Three per recipient domain per 24 hours:** per registrable domain, so a catch-all domain (`a1@`, `a2@example.org`) or subdomain addressing (`anything@user.fastmail.com`) can't turn one inbox into many mailboxes. Public mailbox providers whose other spellings the mailbox key already folds (Gmail, Outlook, Hotmail, Live, MSN, Yahoo, iCloud, AOL) are exempt. Other providers share the limit; if that ever costs real visitors their confirmation, add the provider to the list in `lib/contact-limits.ts` once you know how it spells aliases.
- **A daily cap across the site:** `CONTACT_CONFIRMATION_DAILY_CAP` per UTC day.

The last three are counters in Redis (`lib/contact-limits.ts`), checked in that order; a request one of them refuses doesn't count against the next. A client's or domain's 24 hours start with its first count. Redis stores the client and the domain only as an HMAC keyed with the Redis token, never as they are, and drops them after 24 hours. Past any limit, or if Redis can't be reached, the message still reaches the team and the visitor sees the same response; only the confirmation is skipped.

The endpoint also has a Vercel Firewall rule, set in the dashboard, not in code: at most 2 POSTs to `/api/contact` per IP per 10 minutes. Recreate it on a new project.

### Analytics

Plausible, served first-party, so the browser only talks to hypercerts.org: `/m/s.js` proxies the script and `/m/e` the events (rewrites in `next.config.ts`, the start-up snippet in `app/layout.tsx`). It loads in production only, unless `PLAUSIBLE_SCRIPT_URL` is set.

## Deploy

`main` is production: every merge into `main` deploys hypercerts.org (Vercel project `hypercerts-org`, team `hypercerts-foundation`). Work on a branch and open a pull request. Vercel builds a preview for each pull request, and GitHub Actions runs `pnpm lint` and `pnpm test` (`.github/workflows/ci.yml`). Dependabot opens weekly update pull requests for npm packages and GitHub Actions; they deploy production once merged, like any other.

## Design

See [`DESIGN.md`](./DESIGN.md) for the system: panels on a warm canvas, one type family, living gradient fields, records drawn as UI, and the copy rules (no em dashes, no periods on headings, present tense only for what is live).

## Documents

`/two-pager` and `/technical-one-pager` show a PDF the Foundation sends out: its pages as images and a button that opens the PDF. There is no text version on purpose: the rest of the website says what the documents say, and these pages are about the PDFs. The PDFs are the masters (their HTML sources are gone); the master copies are in Linear and Google Drive.

- `lib/documents.ts` lists every document and every version that was ever live, the current one last. A version's key is the date the PDF was last updated, as Holke gives it (a second update on the same day takes a letter: `2026-12-08b`). Every file of the version carries the key: `public/documents/hypercerts-<slug>-<key>.pdf`, its page images `-p1.png`, `-p2.png`, and the preview card `public/img/og/<slug>-<key>.jpg`.
- `lib/documents.test.mjs` (in `pnpm test`) checks every version: the PDF's size, sha256, page count and title, the page images and the card.
- `next.config.ts` redirects `/<slug>.pdf` to the current PDF and sends `Link: <https://hypercerts.org/<slug>>; rel="canonical"` with every PDF, so search results lead to the page.

A new version of a document:

1. Branch and pull request; only Holke merges. New wording on the pages goes to Holke one item at a time.
2. Add the new PDF to `public/documents/`, named with the update date Holke gives (`hypercerts-two-pager-YYYY-MM-DD.pdf`). Check its sha256 against the copy in Linear or Drive. Never replace or remove a file that was live: saved links and cached previews point at it.
3. `node scripts/render-document.mjs <slug> <key>` writes the page images and prints the version's entry; add it at the end of the document's `versions` in `lib/documents.ts`.
4. `pnpm exec playwright install chromium` (once per machine, or use a local Chrome with `PW_CHANNEL=chrome`), then `node scripts/render-social-card.mjs <key> --only <slug>` for the preview card.
5. Compare the status words in the new PDF ("In use", "Running", "In beta", "in development") with `components/protocol/Status.tsx`, `components/protocol/TwoLayers.tsx`, `components/audience/platforms/PlatformsPath.tsx` and `DESIGN.md`.
6. `pnpm test`, `pnpm lint`, `pnpm build`; look at the page at 390, 768 and 1440 pixels; `curl -I` the PDF on the preview and check the file name in `Content-Disposition`; send Holke the preview.
7. After the merge, `/<slug>.pdf` lands on the new file. Refresh the card in LinkedIn's Post Inspector and Telegram's `@WebpageBot`. In Linear the new version becomes the current doc and the old one an [Old] subpage.

## Blog

Posts are read from the Foundation's AT Protocol repository (`site.standard.document` records published with Leaflet) and cached with `"use cache"` (`cacheLife("minutes")`, tag `blog`). Publishing on Leaflet is enough; there is nothing to deploy. Only documents of the publication in `lib/site.ts` that have a path are posts. A post newer than the cached list is read from its own record (`fetchNewBlogPost`) if its key is from the last 30 days, so its link works the moment it is published, and its page marks the `blog` tag stale so `/blog`, the feed and the sitemap refresh on their next visit. Each post page names its record in `<link rel="site.standard.document">`.

`lib/blog.ts` turns Leaflet's blocks into HTML. Two blocks have a house style:

- **Quote:** a quote written as `"Quote." - Name, Organization` becomes a pull quote with the name as its caption. Any other quote stays a plain quote.
- **Page card:** the page it opens is shown where the card sits, as a box that opens on click. The page's first line is the box's title; in `Remind me: What is Hypercerts?`, "Remind me" becomes a small label above the heading.

`pnpm test` runs the renderer's tests.

Readers follow the blog from the "Follow and subscribe" block (`components/blog/FollowSubscribe.tsx`): Bluesky, X, the RSS feed, or "Subscribe on the Atmosphere". The last one saves a `site.standard.graph.subscription` record, pointing at the publication in `lib/site.ts`, in the reader's own repository, which any reader that supports standard.site picks up (Leaflet's own button writes the same record). The reader types a handle or uses "Sign in with Certified" (`https://certified.one`), and the browser signs in with AT Protocol OAuth as a public client (`@atproto/oauth-client-browser`, `lib/atproto-subscribe.ts`). It asks only for `repo:site.standard.graph.subscription?action=create`, writes the record unless one exists, and signs out again; the site keeps no session or server-side data. Handles are resolved by certified.one, the Foundation's server. `/blog/subscribe` also shows the publication URL and AT-URI to paste into a reader, for people who would rather not sign in or whose sign-in failed. The client ID is `/oauth-client-metadata.json` on whatever host serves the page, so previews work; in development use `http://127.0.0.1:<port>`, not `localhost`, because atproto's loopback clients must return to an IP address.

Images (covers and images inside posts) are served from this site at `/blog-image/<cid>` (`app/blog-image/[cid]/route.ts`), so the image optimizer treats them as local images. The route only fetches blobs of the Foundation's own account (its DID is in `lib/blog.ts`), looking up its server in the PLC directory. That server holds many accounts' files, so never list it as a remote image host in `next.config.ts`: anyone could then have hypercerts.org fetch and resize theirs.
