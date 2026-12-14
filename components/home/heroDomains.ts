/*
  The hero's example fields. Same four records every time (the work, a
  funding receipt, an evaluation, a badge), pointed at a different field:
  the primitives don't change, only the domain. All content is illustrative,
  and every author is a .example handle.
*/
export type HeroDomain = {
  id: string;
  chip: string;
  /* the end of the headline: "Open infrastructure for funding …" */
  phrase: string;
  activity: { author: string; title: string; body: string; scope: string; start: string; more: number };
  receipt: { author: string; amount: string; note: string };
  evaluation: { author: string; text: string };
  badge: { author: string; text: string };
  /* what a screen reader hears when someone picks this field */
  summary: string;
};

export const DOMAINS: HeroDomain[] = [
  {
    id: "land",
    chip: "Regenerative land",
    phrase: "regenerative land",
    activity: {
      author: "riverbank.example",
      title: "Riverbank food forest",
      body: "Fruit and shade trees along 40 km of degraded river, planted by 1,200 farming households.",
      scope: "Agroforestry",
      start: "2026-03-01",
      more: 1196,
    },
    receipt: { author: "commons-round.example", amount: "$140,000", note: "from 3,100 supporters, matched" },
    evaluation: { author: "landtrust.example", text: "Site visit confirms 520 ha planted. Survival at 81%." },
    badge: { author: "peer-network.example", text: "Member in good standing" },
    summary:
      "A food forest along 40 km of river, a matched funding receipt, a land trust's site visit and a peer network's badge.",
  },
  {
    id: "oss",
    chip: "Open source",
    phrase: "open source",
    activity: {
      author: "openmap-lib.example",
      title: "Maintaining an open mapping library",
      body: "Security fixes, releases and code review for a library downloaded 9 million times a week.",
      scope: "Open source",
      start: "2026-01-15",
      more: 136,
    },
    receipt: { author: "infra-fund.example", amount: "$240,000", note: "maintenance grant, paid quarterly" },
    evaluation: { author: "security-audit.example", text: "Security audit: 14 fixes shipped, no critical issues open." },
    badge: { author: "oss-collective.example", text: "Trusted maintainer" },
    summary:
      "Maintaining a library downloaded 9 million times a week, a maintenance grant, a security audit and a collective's badge.",
  },
  {
    id: "news",
    chip: "Journalism",
    phrase: "local journalism",
    activity: {
      author: "water-desk.example",
      title: "Covering water, county by county",
      body: "12 newsrooms reporting together on who gets water and why, with 140 stories and open data.",
      scope: "Local journalism",
      start: "2026-02-01",
      more: 44,
    },
    receipt: { author: "press-fund.example", amount: "$260,000", note: "from 9,800 readers, matched" },
    evaluation: { author: "factcheck.example", text: "Standards review of 140 stories: sourcing documented." },
    badge: { author: "newsroom-network.example", text: "Member, independent news network" },
    summary:
      "Twelve local newsrooms reporting together, reader funding, a standards review and a news network's badge.",
  },
  {
    id: "research",
    chip: "Research",
    phrase: "research",
    activity: {
      author: "heatmap-lab.example",
      title: "Open data on urban heat",
      body: "Readings every 10 minutes from 600 street sensors in 6 cities, open to planners and residents.",
      scope: "Climate research",
      start: "2025-11-01",
      more: 64,
    },
    receipt: { author: "science-fund.example", amount: "$180,000", note: "research grant, second tranche" },
    evaluation: { author: "peer-review.example", text: "Peer review: methods sound, results reproduced in 3 cities." },
    badge: { author: "open-science.example", text: "Open data publisher" },
    summary:
      "Open heat data from 6 cities, a research grant, a peer review and an open science network's badge.",
  },
  {
    id: "social",
    chip: "Social enterprises",
    phrase: "social enterprises",
    activity: {
      author: "pathways-coop.example",
      title: "Paid apprenticeships in 4 cities",
      body: "15 social enterprises giving 200 young people a year paid training in kitchens, repair and care.",
      scope: "Social enterprise",
      start: "2024-09-01",
      more: 11,
    },
    receipt: { author: "jobs-fund.example", amount: "$225,000", note: "$1,500 per apprentice in work" },
    evaluation: { author: "outcomes-audit.example", text: "Follow-up audit: 150 of 200 apprentices still in work a year later." },
    badge: { author: "enterprise-network.example", text: "Member, social enterprise network" },
    summary:
      "Paid apprenticeships across 15 social enterprises, an outcome payment, a follow-up audit and a network's badge.",
  },
];
