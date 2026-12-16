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

`/blog/rss.xml`, `sitemap.xml`, `robots.txt` and `llms.txt` are generated or served from `public/`. Redirects (old docs, the Ma Earth case study, retired preview cards) are in `next.config.ts`.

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
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Upstash Redis, set by the Vercel Marketplace integration. Holds only the daily count of confirmations. Without them (local development) there is no daily cap |
| `CONTACT_CONFIRMATION_DAILY_CAP` | Most confirmations the whole site sends per UTC day. Defaults to `100` |
| `PLAUSIBLE_SCRIPT_URL` | Analytics script to proxy. Defaults to the Foundation's script on analytics.hypercerts.org. Setting it also turns analytics on outside production |

The contact form mails the team, with the visitor's address as `Reply-To`, and sends the visitor a fixed-text confirmation that repeats nothing they typed. Anyone can type any address, so the confirmation has three limits:

- **One per mailbox per 24 hours:** a Resend idempotency key per mailbox, with letter case, `+tag` and Gmail dots folded.
- **Only for visitors [Vercel BotID](https://vercel.com/docs/botid) passes:** an invisible check in the browser (`instrumentation-client.ts`). Other requests still reach the team, marked `[Flagged as automated]`. BotID's server check needs the project's OIDC token setting.
- **A daily cap across the site:** past it, messages still reach the team without a confirmation.

The endpoint also relies on a Vercel Firewall rate limit for `/api/contact`; recreate it on a new project.

### Analytics

Plausible, served first-party, so the browser only talks to hypercerts.org: `/m/s.js` proxies the script and `/m/e` the events (rewrites in `next.config.ts`, the start-up snippet in `app/layout.tsx`). It loads in production only, unless `PLAUSIBLE_SCRIPT_URL` is set.

## Deploy

`main` is production: every merge into `main` deploys hypercerts.org (Vercel project `hypercerts-org`, team `hypercerts-foundation`). Work on a branch and open a pull request. Vercel builds a preview for each pull request, and GitHub Actions runs `pnpm lint` and `pnpm test` (`.github/workflows/ci.yml`). Dependabot opens weekly update pull requests for npm packages and GitHub Actions; they deploy production once merged, like any other.

## Design

See [`DESIGN.md`](./DESIGN.md) for the system: panels on a warm canvas, one type family, living gradient fields, records drawn as UI, and the copy rules (no em dashes, no periods on headings, present tense only for what is live).

## Blog

Posts are read from the Foundation's AT Protocol repository (`site.standard.document` records published with Leaflet) and cached with `"use cache"` (`cacheLife("minutes")`, tag `blog`). Publishing on Leaflet is enough; there is nothing to deploy.

`lib/blog.ts` turns Leaflet's blocks into HTML. Two blocks have a house style:

- **Quote:** a quote written as `"Quote." - Name, Organization` becomes a pull quote with the name as its caption. Any other quote stays a plain quote.
- **Page card:** the page it opens is shown where the card sits, as a box that opens on click. The page's first line is the box's title; in `Remind me: What is Hypercerts?`, "Remind me" becomes a small label above the heading.

`pnpm test` runs the renderer's tests.

Readers follow the blog from the "Follow and subscribe" block (`components/blog/FollowSubscribe.tsx`): Bluesky, X, the RSS feed, or "Subscribe on the Atmosphere". The last one saves a `site.standard.graph.subscription` record, pointing at the publication in `lib/site.ts`, in the reader's own repository, which any reader that supports standard.site picks up (Leaflet's own button writes the same record). The reader types a handle or uses "Sign in with Certified" (`https://certified.one`), and the browser signs in with AT Protocol OAuth as a public client (`@atproto/oauth-client-browser`, `lib/atproto-subscribe.ts`). It asks only for `repo:site.standard.graph.subscription?action=create`, writes the record unless one exists, and signs out again; the site keeps no session or server-side data. Handles are resolved by certified.one, the Foundation's server. `/blog/subscribe` also shows the publication URL and AT-URI to paste into a reader, for people who would rather not sign in or whose sign-in failed. The client ID is `/oauth-client-metadata.json` on whatever host serves the page, so previews work; in development use `http://127.0.0.1:<port>`, not `localhost`, because atproto's loopback clients must return to an IP address.

Images (covers and images inside posts) are served from this site at `/blog-image/<cid>` (`app/blog-image/[cid]/route.ts`), so the image optimizer treats them as local images. The route only fetches blobs of the Foundation's own account (its DID is in `lib/blog.ts`), looking up its server in the PLC directory. That server holds many accounts' files, so never list it as a remote image host in `next.config.ts`: anyone could then have hypercerts.org fetch and resize theirs.
