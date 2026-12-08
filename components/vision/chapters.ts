/* The chapters of the vision essay, in reading order. Each carries the
   palette the sticky field drifts to while that chapter is being read. */

export type Palette = [string, string, string, string];

export type Chapter = {
  id: string;
  index: string;
  nav: string;
  palette: Palette;
};

export const chapters: Chapter[] = [
  {
    id: "start",
    index: "00",
    nav: "Where we are going",
    // canopy: the signature green
    palette: ["#0b3b2e", "#1e9a7a", "#8fd16b", "#e9f7a0"],
  },
  {
    id: "the-problem",
    index: "01",
    nav: "Valuable work, no business model",
    // soil: clay into sand
    palette: ["#2a1d15", "#8a5a3a", "#d9a77a", "#f3e6cf"],
  },
  {
    id: "trust-that-travels",
    index: "02",
    nav: "Trust that travels",
    // dawn
    palette: ["#9ccbe6", "#f6b98a", "#f7d36b", "#fbe9c4"],
  },
  {
    id: "protocol-not-platform",
    index: "03",
    nav: "A protocol, not a platform",
    // dusk: the Certified blue-teal
    palette: ["#0f2b3a", "#1e7f86", "#7ec4c9", "#cfe7e2"],
  },
  {
    id: "beyond-funding",
    index: "04",
    nav: "Beyond funding",
    // ember: people, markets, warmth
    palette: ["#c8401f", "#f08548", "#f7c948", "#f9e7b0"],
  },
  {
    id: "our-plan",
    index: "05",
    nav: "Our plan",
    // growth: deep green into lime
    palette: ["#0e3f2f", "#2f9a55", "#c9e86a", "#f4f6c8"],
  },
  {
    id: "what-we-will-not-do",
    index: "06",
    nav: "What we will not do",
    // night
    palette: ["#070b09", "#0f2a22", "#17624d", "#2d8a6a"],
  },
  {
    id: "who-we-are",
    index: "07",
    nav: "Who we are",
    // morning canopy: green with a warm top
    palette: ["#0b3b2e", "#1e9a7a", "#9fd9a8", "#fbe9c4"],
  },
];

/* The same four colours as a CSS gradient: the first paint, and the
   whole picture when WebGL is unavailable. Dark tones low, light high. */
export function paletteCss([c0, c1, c2, c3]: Palette) {
  return [
    `radial-gradient(120% 70% at 20% 105%, ${c0} 0%, transparent 62%)`,
    `radial-gradient(110% 60% at 80% -5%, ${c3} 0%, transparent 62%)`,
    `radial-gradient(90% 60% at 60% 45%, ${c2} 0%, transparent 72%)`,
    c1,
  ].join(", ");
}
