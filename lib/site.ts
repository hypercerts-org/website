export const siteUrl = "https://hypercerts.org";

export const links = {
  docs: "https://docs.hypercerts.org",
  guide: "https://docs.hypercerts.org/guide",
  clientIntegration: "https://docs.hypercerts.org/client-integration",
  releases: "https://docs.hypercerts.org/releases",
  communityCall: "https://luma.com/calendar/cal-GXmNeaYqKMvLTI4",
  github: "https://github.com/hypercerts-org",
  lexicon: "https://github.com/hypercerts-org/hypercerts-lexicon",
  epds: "https://github.com/hypercerts-org/ePDS",
  cgs: "https://github.com/hypercerts-org/certified-group-service",
  bluesky: "https://bsky.app/profile/hypercerts.org",
  twitter: "https://twitter.com/hypercerts",
  telegram: "https://t.me/+o4wPsJ7yEZYzNGFk",
  linkedin: "https://www.linkedin.com/company/hypercerts",
  email: "team@hypercerts.org",
  leaflet: "https://hypercerts.leaflet.pub",
  certified: "https://certified.app",
  atproto: "https://atproto.com",
  maEarth: "https://maearth.com",
  maEarthProjects: "https://maearth.com/projects",
  gainforest: "https://gainforest.earth",
  silvi: "https://silvi.earth",
  goodMarket: "https://goodmarket.global",
  schwab: "https://www.schwabfound.org",
  restor: "https://restor.eco",
  maEarthCase: "/blog/3mvru46xfus2r",
  maEarthInterviewPost: "/blog/3n3scs7e3h22c",
  shareDataPost: "/blog/3n2lw7wlfns2s",
  atmospherePost: "/blog/3mj43am6rnc2r",
  whyPost: "/blog/3m6mnb2riz22o",
} as const;

/* The blog's standard.site publication record, which Leaflet keeps. A reader on
   AT Protocol subscribes by the record's address or by its URL: the URL serves
   the address at /.well-known/site.standard.publication. This site serves it
   at /.well-known/site.standard.publication/blog too, for a record whose url
   is https://hypercerts.org/blog. `url` is what /blog/subscribe shows. */
export const publication = {
  url: "https://hypercerts.leaflet.pub",
  uri: "at://did:plc:s4puetfspot742ai7y4otuel/site.standard.publication/3m6mltaxaz22o",
} as const;

export type NavItem = { label: string; href: string; external?: boolean };

export const primaryNav: NavItem[] = [
  { label: "Vision", href: "/vision" },
  { label: "Funders", href: "/funders" },
  { label: "Platforms", href: "/platforms" },
  { label: "Protocol", href: "/protocol" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

export const footerNav: { header: string; links: NavItem[] }[] = [
  {
    header: "Explore",
    links: [
      { label: "Vision", href: "/vision" },
      { label: "Protocol", href: "/protocol" },
      { label: "For funders", href: "/funders" },
      { label: "For platforms", href: "/platforms" },
    ],
  },
  {
    header: "Foundation",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
      { label: "Releases", href: links.releases, external: true },
    ],
  },
  {
    header: "Build",
    links: [
      { label: "Docs", href: links.docs, external: true },
      { label: "The Guide", href: links.guide, external: true },
      { label: "GitHub", href: links.github, external: true },
      { label: "Certified", href: links.certified, external: true },
    ],
  },
  {
    header: "Follow",
    links: [
      { label: "Bluesky", href: links.bluesky, external: true },
      { label: "LinkedIn", href: links.linkedin, external: true },
      { label: "X (Twitter)", href: links.twitter, external: true },
      { label: "Telegram", href: links.telegram, external: true },
    ],
  },
];
