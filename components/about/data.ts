/* The people of the Foundation and the teams it builds with. Used by the
   About page and its JSON-LD. Photos are from the previous site; confirm
   with each person before changing them. */

export type Social = { github?: string; bluesky?: string; linkedin?: string };

export type Person = {
  name: string;
  role: string;
  photo: string;
  bio?: string;
} & Social;

export const team: Person[] = [
  {
    name: "Holke Brammer",
    role: "Founder and director",
    photo: "/img/team/holke-brammer.png",
    bio: "Leads the Foundation, its strategy and its partnerships.",
    github: "https://github.com/holkexyz",
    bluesky: "https://bsky.app/profile/holke.xyz",
    linkedin: "https://www.linkedin.com/in/holke",
  },
  {
    name: "Evelyn Osman",
    role: "Engineering",
    photo: "/img/team/evelyn-osman.png",
    bio: "Builds and runs the infrastructure for the protocol.",
    github: "https://github.com/Ashex",
    bluesky: "https://bsky.app/profile/kandake.africa",
    linkedin: "https://www.linkedin.com/in/evelyn-osman/",
  },
  {
    name: "Karma Yoezer",
    role: "Engineering",
    photo: "/img/team/karma-yoezer.png",
    bio: "Builds and runs the infrastructure, the Hypercerts API and the developer tools.",
    github: "https://github.com/Kzoeps",
    bluesky: "https://bsky.app/profile/kzoeps.com",
    linkedin: "https://www.linkedin.com/in/kzoeps/",
  },
  {
    name: "Kristofer Lund",
    role: "Product",
    photo: "/img/team/kristofer-lund.jpg",
    bio: "Shapes the protocol, the frontends, the docs and how we explain it.",
    github: "https://github.com/kristoferlund",
    bluesky: "https://bsky.app/profile/kristofer.certified.one",
    linkedin: "https://www.linkedin.com/in/kristoferlund/",
  },
];

export type Collaborator = {
  name: string;
  href: string;
  description: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  invert?: boolean;
  people: Omit<Person, "role">[];
};

export const collaborators: Collaborator[] = [
  {
    name: "Ma Earth",
    href: "https://maearth.com",
    description: "Ma Earth runs funding rounds for grassroots nature projects around the world.",
    logo: "/img/maearth_logo.png",
    logoWidth: 590,
    logoHeight: 168,
    invert: true,
    people: [
      {
        name: "Matthew Monahan",
        photo: "/img/collaborators/matthew-monahan.png",
        bluesky: "https://bsky.app/profile/matthewmonahan.com",
        linkedin: "https://www.linkedin.com/in/matthewmonahan",
      },
      {
        name: "Ken Beckers",
        photo: "/img/collaborators/ken-beckers.jpg",
        github: "https://github.com/bitbeckers",
        bluesky: "https://bsky.app/profile/bitbeckers.bsky.social",
        linkedin: "https://www.linkedin.com/in/kenbeckers",
      },
    ],
  },
  {
    name: "GainForest",
    href: "https://gainforest.earth",
    description: "GainForest builds open tools for community-led restoration around the world.",
    logo: "/img/gainforest_earth_logo.png",
    logoWidth: 811,
    logoHeight: 177,
    people: [
      {
        name: "Sharfina Adamantine",
        photo: "/img/collaborators/sharfina-adamantine.png",
        github: "https://github.com/s-adamantine",
        bluesky: "https://bsky.app/profile/sharfyae.bsky.social",
        linkedin: "https://www.linkedin.com/in/sharfina-adamantine",
      },
      {
        name: "David Dao",
        photo: "/img/collaborators/david-dao.png",
        github: "https://github.com/daviddao",
        bluesky: "https://bsky.app/profile/daviddao.org",
        linkedin: "https://www.linkedin.com/in/dwddao",
      },
    ],
  },
  {
    name: "Silvi",
    href: "https://silvi.earth",
    description: "Silvi helps communities plant the right trees in the right place at the right time.",
    logo: "/img/silvi_logo.png",
    logoWidth: 613,
    logoHeight: 218,
    people: [
      {
        name: "Djimo Serodio",
        photo: "/img/collaborators/djimo-serodio.png",
        github: "https://github.com/DjimoSerodio",
        bluesky: "https://bsky.app/profile/djimoserodio.bsky.social",
        linkedin: "https://www.linkedin.com/in/djimoserodio",
      },
      {
        name: "Sev Nightingale",
        photo: "/img/collaborators/sev-nightingale.png",
        github: "https://github.com/sevnightingale",
        linkedin: "https://www.linkedin.com/in/sev-nightingale",
      },
    ],
  },
  {
    name: "Protocol Labs",
    href: "https://protocol.ai",
    description: "Protocol Labs is an innovation network driving breakthroughs in computing.",
    logo: "/img/protocollabs_logo.png",
    logoWidth: 398,
    logoHeight: 96,
    people: [
      {
        name: "David Dao",
        photo: "/img/collaborators/david-dao.png",
        github: "https://github.com/daviddao",
        bluesky: "https://bsky.app/profile/daviddao.org",
        linkedin: "https://www.linkedin.com/in/dwddao",
      },
    ],
  },
];
