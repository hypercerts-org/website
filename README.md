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
| `/privacy`, `/terms` | Legal |

`/blog/rss.xml`, `sitemap.xml`, `robots.txt` and `llms.txt` are generated or served from `public/`.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
pnpm lint
```

Next.js 16.5 (App Router, `cacheComponents`), React 19, Tailwind CSS 4. Next.js APIs in this version differ from older releases: read the bundled docs in `node_modules/next/dist/docs/` before changing framework code (see `AGENTS.md`).

### Environment

| Variable | Used by |
|---|---|
| `RESEND_API_KEY` | Contact form delivery |
| `RESEND_FROM_EMAIL` | Sender for contact emails |
| `CONTACT_TO_EMAIL` | Inbox that receives contact messages |

The contact endpoint relies on a Vercel Firewall rate limit for `/api/contact`; recreate it on a new project.

## Design

See [`DESIGN.md`](./DESIGN.md) for the system: panels on a warm canvas, one type family, living gradient fields, records drawn as UI, and the copy rules (no em dashes, no periods on headings, present tense only for what is live).

## Blog

Posts are read from the Foundation's AT Protocol repository (`site.standard.document` records published with Leaflet) and cached with `"use cache"` (`cacheLife("minutes")`, tag `blog`). Publishing on Leaflet is enough; there is nothing to deploy.

`lib/blog.ts` turns Leaflet's blocks into HTML. Two blocks have a house style:

- **Quote:** a quote written as `"Quote." - Name, Organization` becomes a pull quote with the name as its caption. Any other quote stays a plain quote.
- **Page card:** the page it opens is shown where the card sits, as a box that opens on click. The page's first line is the box's title; in `Remind me: What is Hypercerts?`, "Remind me" becomes a small label above the heading.

`pnpm test` runs the renderer's tests.
