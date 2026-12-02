export type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  detail: string;
  stack: string[];
  repo: string;
  demo?: string;
  accent: string;
  mark: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    number: "01",
    name: "KnightForge",
    category: "Chess · Interactive systems",
    description: "A chess experience built around the challenge of playing against an opponent that can think ahead.",
    detail: "A personal chess project with a public playable build. The repository is C++ and the live experience is published through GitHub Pages; deeper engine and difficulty claims are intentionally left for a verified technical write-up.",
    stack: ["C++", "GitHub Pages", "Chess"],
    repo: "https://github.com/Areeb-coder/KnightForge",
    demo: "https://areeb-coder.github.io/KnightForge/",
    accent: "#d5f36a",
    mark: "♞",
    featured: true
  },
  {
    number: "02",
    name: "Cambridge Battlecode",
    category: "Competitive agents · Strategy",
    description: "An ongoing exploration of autonomous agents, decision-making, and iterative strategy optimisation.",
    detail: "Work across bot implementations, local tournaments, replay analysis, and controlled strategy experiments. Public repository evidence is linked separately; no Elo or placement claim is made here.",
    stack: ["C++", "Algorithms", "Simulation"],
    repo: "https://github.com/Areeb-coder/botmatchmaker",
    accent: "#a2b1ff",
    mark: "⌘",
    featured: true
  },
  {
    number: "03",
    name: "WhatsApp Summarizer",
    category: "Applied AI · Productivity",
    description: "A tool exploring how long chat histories can become easier to scan and understand.",
    detail: "The public repository provides the starting point for a deeper case study. Implementation specifics and deployment details should be added only after a local code review.",
    stack: ["Python", "NLP", "Web application"],
    repo: "https://github.com/Areeb-coder/whatsapp-summarizer",
    accent: "#a7e8d1",
    mark: "≋"
  },
  {
    number: "04",
    name: "Offline Summarizer",
    category: "Machine learning · Local-first tools",
    description: "An experiment in bringing text summarisation closer to the device and away from always-on services.",
    detail: "A public repository exists. This portfolio avoids asserting model architecture, offline guarantees, or benchmarks until those can be verified directly from the source.",
    stack: ["Python", "NLP", "Local inference"],
    repo: "https://github.com/Areeb-coder/offline-summarizer",
    accent: "#ffad91",
    mark: "◉"
  },
  {
    number: "05",
    name: "Drone Vision Project",
    category: "Computer vision · Robotics",
    description: "A computer-vision-oriented project exploring visual understanding in a drone context.",
    detail: "The repository is public and substantial in size. The exact models, dataset, deployment setup, and achieved performance have not been independently verified for this build.",
    stack: ["Python", "Computer vision"],
    repo: "https://github.com/Areeb-coder/DroneVisionProject",
    accent: "#e9c7ff",
    mark: "⌖"
  },
  {
    number: "06",
    name: "Piper Chess Club",
    category: "Leadership · Community",
    description: "A digital home for a chess community, its identity, events, and competitive culture.",
    detail: "A public club website repository. The work can be presented alongside leadership in the Piper Chess Club, with event details maintained in the project itself.",
    stack: ["Web development", "Community"],
    repo: "https://github.com/Areeb-coder/piper-chess-club",
    accent: "#f4d477",
    mark: "♜"
  }
];

export const experiments = [
  { title: "AI & intelligent systems", note: "Prototyping useful interfaces around machine learning and language models.", tag: "01 / INTELLIGENCE" },
  { title: "Agents & game strategy", note: "Testing decision-making through chess, competitive bots, and simulations.", tag: "02 / AUTONOMY" },
  { title: "Developer tooling", note: "Building small tools that remove friction from the way software gets made.", tag: "03 / TOOLING" },
  { title: "Full-stack experiments", note: "Connecting polished frontends to practical backend systems and APIs.", tag: "04 / SYSTEMS" }
];
