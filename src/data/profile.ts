// Awards and interests shown in the "Beyond work" section.
// Sources: Pyie's LinkedIn posts and certifications, and the resume in /public.

export type Award = {
  /** Short tag, e.g. the placing. */
  label: string;
  title: string;
  detail: string;
  /** Id of a project in data/projects.ts; adds a link that opens it. */
  project?: string;
  projectName?: string;
};

export const awards: Award[] = [
  {
    label: "1st place",
    title: "Agnes AI Hackathon Singapore 2026",
    detail: "Held at Singapore Management University, co-hosted by SMUAI.",
    project: "fitz",
    projectName: "Fitz",
  },
  {
    label: "2nd place",
    title: "NEBULA X Hackathon 2026",
    detail: "Organised by the Land Transport Authority.",
    project: "pliz",
    projectName: "PLiZ",
  },
  {
    label: "1st place",
    title: "Youth Impact Hack 2026",
    detail: "Winner of the Youth Employability track.",
    project: "hire-me-maybe",
    projectName: "Hire Me Maybe",
  },
  {
    label: "3rd place",
    title: "Geospatial Innovation Challenge",
    detail:
      "Singapore Land Authority, powered by Amazon Web Services · 2025.",
  },
  {
    label: "Scholarship",
    title: "SIT Scholarship",
    detail: "Singapore Institute of Technology.",
  },
  {
    label: "Academic",
    title: "Director’s List",
    detail: "Nanyang Polytechnic.",
  },
  {
    label: "Leadership",
    title: "Certificate of Recognition",
    detail: "President, Peer Supporter Club · Nanyang Polytechnic, AY2023/24.",
  },
  {
    label: "Service",
    title: "Stars Award",
    detail: "Peer Supporter Club, Nanyang Polytechnic.",
  },
];

export type OutsideItem = {
  id: "hackathons" | "people" | "mobility" | "hardware";
  title: string;
  copy: string;
};

// Add personal interests here (sport, music, food, travel…) as Pyie supplies them.
export const outside: OutsideItem[] = [
  {
    id: "hackathons",
    title: "Hackathon weekends.",
    copy: "I like building against the clock with friends. Four placements so far, two of them first place.",
  },
  {
    id: "people",
    title: "Looking out for people.",
    copy: "Peer support stayed with me beyond the club. I helped run a self-compassion booth with Care Corner Singapore and completed Mission X with Youth Corps Singapore.",
  },
  {
    id: "mobility",
    title: "Curious about what’s next.",
    copy: "As an SIT AV Advocate at LTA’s Autonomous Vehicle Roadshow in Punggol, I saw up close how self-driving vehicles are tested and prepared for real roads.",
  },
  {
    id: "hardware",
    title: "Hands on with hardware.",
    copy: "I enjoy repairing PCs and laptops, reading schematics and soldering components onto circuit boards.",
  },
];
