/**
 * Events I've taken part in, for /activities. Years are listed newest first,
 * and events within a year in the order shown on the page.
 *
 * - `note`: my role or result at the event (an award, "Participant", …),
 *   shown as a chip next to the name.
 * - `date`: when it ran, as display text ("20–21 Nov 2026").
 * - `href`: the event's own page (or a post about it), opened in a new tab.
 * - `project`: slug of what I made there, from public/projects.json. The page
 *   shows its name and links to its project page; an unknown slug fails the build.
 * - `team`: the team's name.
 *
 * Leave any of them out when there is none.
 */
export type Activity = {
  name: string;
  note?: string;
  date?: string;
  href?: string;
  project?: string;
  team?: string;
};

export type ActivityYear = {
  year: number;
  items: readonly Activity[];
};

export const activities: readonly ActivityYear[] = [
  {
    year: 2026,
    items: [
      { name: "Tanda Hackathon", date: "20–21 Nov 2026", href: "https://luma.com/rr2lgp2t" },
      {
        name: "UQISA Lentera Forum Product Showcase",
        note: "Talker",
        date: "18 Sep 2026",
        href: "https://www.instagram.com/p/Dc9uGl3gcnz/",
      },
      {
        name: "UQIES Weekend of Startups",
        date: "28–30 Aug 2026",
        href: "https://luma.com/ggqqo3ok",
        project: "bitmore",
        team: "4W1C",
      },
      {
        name: "UQCS Game Jam",
        note: "Best Story & Art",
        date: "May 2026",
        href: "https://www.instagram.com/p/DYYmULWkSrZ/",
        project: "ashes-of-alengka",
        team: "The team that if we win we will cut Kenny’s hair",
      },
    ],
  },
  {
    year: 2025,
    items: [
      { name: "UQIES Stupid Hackathon", date: "5–6 Sep 2025", href: "https://luma.com/03cbxp30" },
      {
        name: "Software Engineering Academy at Compfest 17",
        note: "Passed Phase 1",
        project: "seacatering",
      },
      {
        name: "Capture The Flag at Compfest 17",
        note: "Participant",
        date: "4–5 Oct 2025",
        href: "https://ctftime.org/event/2900/",
      },
      {
        name: "Game Jam by IGI at Compfest 17",
        note: "Participant",
        date: "2–4 Aug 2025",
        href: "https://itch.io/jam/igi-game-jam-2025",
        project: "mercusuram",
      },
      {
        name: "GMTK Game Jam 2025",
        date: "30 Jul – 3 Aug 2025",
        href: "https://loliakulka.itch.io/q-q-joker",
        project: "qq-joker",
      },
    ],
  },
];
