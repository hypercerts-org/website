# hypercerts.org v2: design system

The site is built from **panels on a warm stone canvas**. Each section is one rounded panel (or a row of panels) separated by a thin gutter, so the page reads like a set of plates laid on a table. Colour lives in **living gradient fields** and in **records drawn as UI**; everything else is ink on white.

## Principles

- **Show the record.** Hypercerts is about records that travel. Wherever possible, show a record (`RecordCard`, the anatomy explorer, JSON with real lexicon field names) rather than an abstract icon.
- **One family, one weight.** Instrument Sans at weight ~420 for everything. Hierarchy comes from size and from two tones of ink (`text-ink` then `tone-2`/`text-ink-3`), never from bold. Geist Mono only for labels, lexicon names and metadata.
- **Two-tone sentences.** A statement in ink, its continuation in grey. Used for statements and lead paragraphs, not body copy.
- **Calm motion.** Reveal on scroll (rise), slow gradient drift, and a field switcher in the hero that makes one pass and stops. Everything respects `prefers-reduced-motion` and works without JS.

## Layout

- `frame` = horizontal gutter. Every section: `<section className="frame mt-[var(--gutter)]">` then a `panel`.
- `panel` = rounded 22px, white, `overflow: clip`, `position: relative`. `panel-pad` = responsive padding (`--pad`, 22 to 64px).
- `Panel` (components/ui/Section.tsx) wraps both. Tones: `white`, `tone` (#e8e7e1), `night` (#0d1210), `clear`.
- Side-by-side panels: `grid gap-[var(--gutter)] lg:grid-cols-12`.
- Sections open with `Label` (mono index + name, e.g. `03  The idea`). Index numbers restart per page.

## Type utilities (app/globals.css)

| Utility | Use |
|---|---|
| `t-hero` | Closing statements, page heroes (up to ~90px) |
| `t-display` | Section headings (up to ~68px) |
| `t-title` | Sub-section headings (up to ~44px) |
| `t-statement` | Two-tone statements (up to ~32px) |
| `t-lead` | Lead paragraphs (~20px) |
| `t-body` | Body copy |
| `t-label` | Mono uppercase labels |
| `t-mono` | Mono inline (lexicon names, handles, dates) |
| `t-num` | Tabular numerals |
| `text-living` / `text-living-light` | The green accent ramp, for one phrase at a time |

Body copy is `text-ink-2`; headings `text-ink`. On night panels use `text-white` and `text-mist`.

## Colour

Tokens: `canvas #f1f0eb`, `panel #fff`, `tone #e8e7e1`, `ink #121211`, `ink-2 #5f5e59`, `ink-3 #686762`, `line #e1dfd8`, `night #0d1210`, `mist #a7b0ab`, `accent #0a6e55`, `accent-soft #dcefe6`, plus the field palette (`forest`, `teal`, `leaf`, `lime`, `sun`, `apricot`, `ember`, `sky`).

Every text colour passes WCAG AA (4.5:1) on `panel`, `canvas` and `tone`: `ink-3` and `accent` were darkened for this, so don't lighten them. `mist` is for solid `night` panels only, not for text on a gradient.

`GradientField` presets: `canopy` (green, the signature; dark text or white cards on top), `deep` (deeper canopy, for panels with white text), `dawn` (sky to peach), `ember` (warm; dark text), `dusk` (teal-blue, used for Certified), `meadow` (pale), `night` (dark green glow). Put `grain` on the panel for film grain. **Keep live WebGL fields to about six per page**; for small or repeated fields pass `still` (CSS only). Fields start only when they come near the viewport and give their WebGL context back when they unmount.

**Text on a field.** The fields drift, so the colour behind a word changes. White text goes on `deep`, `night` or `dusk` plus a scrim where the text sits (left-to-right on wide screens, bottom-up on narrow ones), and labels use `text-white/70` or more. Dark text goes on `canopy`'s light end, `dawn`, `meadow` or `ember`. Check a new panel at 390 and 1440 for 4.5:1 (3:1 for text 24px and up).

## Components

- `components/brand/Logo.tsx`: `Mark` (inline mark), `Seal` (rosette, fill or stroke), `Wordmark` (official lockup images), `CertifiedMark` (the official Certified brandmark: white tile on dark panels, black on light), `CertifiedGlyph` (the same glyph without its tile, in the text colour, for a surface that is already dark, such as a black button). Official Certified files (brandmark, wordmark, "Sign in with Certified" button) are in `public/brand/certified/`, copied from `hypercerts-org/certified-app` `public/brand/`. Use them as they are; don't redraw Certified with a generic icon. `AtprotoLogo` and `AtprotoMark` (on a tile) render AT Protocol's logo, which atproto.com sets in type: `at://` in a heavy mono. There is no image file for it.
- `components/ui/Button.tsx`: `Button` (solid, soft, ghost, light, outline-light; `arrow` or `external`), `TextLink`, arrows.
- Shape means clickable: a fully round pill (`rounded-full`) is only ever a button, link or choice chip. Anything that is not clickable (tags, status badges, layer labels, list items inside figures) uses a small radius, `rounded-[6px]` to `rounded-[8px]`; profile nodes in diagrams use a rounded square tile (`rounded-[16px]` to `rounded-[24px]`). The one exception is a button drawn inside an illustrated app mock-up, such as "Back this" on the Platforms hero.
- `components/ui/Section.tsx`: `Panel`, `Label` (`tone`: `light`, `dark`, or `color` for dark text on a bright field), `TwoTone`.
- `components/records/RecordCard.tsx`: a record as UI, with `KIND_META` (lexicon NSIDs and colours). `HeroRecords` is the hero composition.
- `components/motion/`: `RevealRoot` (global, Web Animations; add `reveal` to elements and `data-stagger` to a parent), `CountUp`, `useReducedMotion`. Above the fold, use `rise` instead of `reveal`: a CSS-only entrance (delay with `--d`) so the headline paints before JavaScript loads. If the script never arrives, a CSS failsafe shows all `reveal` content after 2.5s.
- `components/home/`: the homepage sections in order: `Hero`, `Router` (the three ways in, in the third person: For funders, For platforms and networks, For builders), `Problem`, `WhyNow`, `Records`, `Proof`, `Layers`, `Commons`, `Direction`, `Latest`, `Closing`.
- Hero field switcher (`components/home/Hero.tsx`, content in `heroDomains.ts`): five chips under "Open infrastructure for funding valuable work". A chip changes the end of the headline and the four record cards together; the kinds of record stay the same, only the field changes. On its own it makes one pass through the fields (first step after 3.2s, then 3.8s each), returns to "valuable work" and stops. It pauses while the pointer or focus is on the chips, or the hero is off screen or the tab is hidden; it stops for good once someone picks a chip, and never moves by itself under reduced motion. All phrases share one grid cell (`.phrase-stack`), so the headline never changes height.
- `components/visual/GradientField.tsx`.
- Blog posts (`.prose-hc` in `app/globals.css`, HTML from `lib/blog.ts`; README, "Blog"): a pull quote (`.hc-quote`) has a 2px accent rule on its left, the quote in ink at a larger size with its opening mark hung in the margin, and the name as a caption in `ink-2`. A page card (`.hc-box`) is a `<details>` box on the canvas colour with the card radius; its summary holds an optional accent label, the title, and a round plus toggle (clickable, so fully round) that turns into a close mark when the box opens, without turning under reduced motion.
- Following the blog (`components/blog/FollowSubscribe.tsx`) names no single reader: Bluesky, X and RSS chips, and a "Subscribe on the Atmosphere" `<details>` box. The box holds signing in to subscribe: "Sign in with Certified" first: the site's solid 44px pill with Certified's glyph straight on it, no tile (`CertifiedGlyph`; 18px, 8px from the label, its centre level with the capitals). The official button image stays on the protocol page, where it shows what apps display. Then "or your handle" with a 44px handle field (16px text, so phones don't zoom) and Subscribe, and one line naming readers. `/blog/subscribe` is where the sign-in returns and says whether it worked; opened on its own, or after a sign-in that was cancelled or failed, it also shows the publication URL and AT-URI with copy buttons (`ReaderAddress`), for readers who add the blog in their reader instead. `FollowSubscribe` sits in the `/blog` masthead and closing panel; `FollowStrip`, one line of mono labels whose box opens over the page, sits beside "Keep reading" on a post. The publication record is `publication` in `lib/site.ts`.
- Focus: a 2px accent ring everywhere; inside `text-white`, `bg-night` or `bg-ink` containers it turns white. External links carry an arrow and a screen-reader "(opens in a new tab)"; `Button` and `TextLink` add both when `external` is set.
- Link preview cards: one per main page (home, vision, funders, platforms, protocol, about, contact, blog), each with the page's headline on its hero's colour field. Source: `scripts/social-card.html` (open it with `?page=funders` to see one card). Render them all with `node scripts/render-social-card.mjs YYYY-MM-DD`, which writes `public/img/og/<page>-YYYY-MM-DD.jpg`. Then set `OG_DATE` in `lib/metadata.ts` to that date and add the previous date to `retiredOgDates`, so old shares redirect to the new cards. A second set on the same day takes a letter, as in `2026-12-08b`; never reuse a date that was live, because messengers cache the card by its URL. Other pages use the home card. Blog posts generate their own (`app/blog/[slug]/opengraph-image.tsx`), with the same centre square: logo, date, title and address in the middle column.
  - **Design for the centre square.** WhatsApp, Telegram, Messenger and Slack's compact view show only the middle 630×630 of the 1200×630 card. So the logo, headline, main record and address all sit between x 285 and 915: the logo and headline at the top, the main record below them, and the address centred at the bottom. Side cards sit outside the square, in the lower half, at different heights; they only show in the wide preview. The card fills the image edge to edge, because apps round the corners. X draws the domain at the bottom left, so nothing important goes there.
  - **Keep the address and headline readable.** The address (20px) needs at least 4.5:1 against the field and the headline at least 3:1. When a light glow in a field sits behind either, move the glow, not the text.
  - **The blog card shows the latest posts,** so render the cards again whenever a post is published.

## Copy rules

- **No em dashes** in site copy, labels or metadata. Use a comma, colon, or two sentences.
- **Headings never end with a period.** Internal punctuation is fine.
- Say the job, not the component: "accounts", "records", "repositories", not PDS, AppView, relay (except on the protocol page, for developers).
- "Certified" is the name of our accounts and services, not a certification scheme.
- Good Market is "a digital commons", never "a platform". Name the Schwab Foundation and the World Economic Forum only in the terms of the 18 Nov 2026 post.
- Claims: Ma Earth = 201 projects, 56 countries, 11,700+ donors, almost $2.2M, three-week campaign. Never "60+ countries" or "217". Do not state 501(c)(3). Do not mention Gitcoin. Private data sharing, the entryway and the SDK are "in development".
- Present tense only for what is live. Network effects are a direction, not a fact.
- **The documents are exempt.** The text in `lib/documents/` is a verbatim copy of the two-pager and technical one-pager PDFs, so these rules don't apply to it. Nobody edits it except with a new PDF version (README, "Documents"). The pages around it (`components/documents/`) follow the rules.
