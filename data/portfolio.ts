export type Project = {
  id: string;
  number: string;
  name: string;
  eyebrow: string;
  category: string;
  description: string;
  deeper: string;
  role: string;
  stack: string[];
  repo: string;
  demo?: string;
  visual: "chess" | "agent" | "chat" | "vision" | "club" | "data" | "terminal" | "travel";
  status: string;
};

export const github = "https://github.com/Areeb-coder";

export const projects: Project[] = [
  {
    id: "knightforge", number: "01", name: "KnightForge", eyebrow: "THE BOARD IS YOURS", category: "Interactive chess · C++",
    description: "A chess-focused interactive project built around the tension between a clean playing experience and the logic behind each move.",
    deeper: "KnightForge has a public playable build and a public C++ repository. The portfolio links both directly; deeper engine architecture, difficulty design and performance claims are intentionally not asserted without a line-by-line source review.",
    role: "Independent project", stack: ["C++", "Chess", "GitHub Pages"], repo: `${github}/KnightForge`, demo: "https://areeb-coder.github.io/KnightForge/", visual: "chess", status: "LIVE DEMO"
  },
  {
    id: "battlecode", number: "02", name: "Cambridge Battlecode", eyebrow: "DECISION-MAKING UNDER PRESSURE", category: "Autonomous agents · Strategy",
    description: "A competitive-agent engineering track built around simulation, tactical decisions and repeatable improvement loops.",
    deeper: "The work has involved bot implementations, local match tooling, replay inspection and controlled strategy experiments. The linked public repositories cover the bot and supporting tooling; this page deliberately avoids publishing unverified rankings or Elo figures.",
    role: "Bot strategy & tooling", stack: ["C++", "Algorithms", "Simulation", "Benchmarking"], repo: `${github}/sagev135`, visual: "agent", status: "RESEARCH LOG"
  },
  {
    id: "whatsapp", number: "03", name: "WhatsApp Summarizer", eyebrow: "LESS SCROLL. MORE SIGNAL.", category: "Applied AI · Productivity",
    description: "A tool exploring how long chat histories can become easier to scan, search and understand.",
    deeper: "A public repository is available. The live details on this page stay at the level supported by the project name and prior project context; add implementation architecture and measured outcomes after the repository is reviewed locally.",
    role: "Product development", stack: ["Python", "NLP", "Web application"], repo: `${github}/whatsapp-summarizer`, visual: "chat", status: "SOURCE AVAILABLE"
  },
  {
    id: "dronevision", number: "04", name: "Drone Vision", eyebrow: "SEE THE SYSTEM DIFFERENTLY", category: "Computer vision · Robotics",
    description: "A computer-vision-oriented project exploring visual understanding in a drone context.",
    deeper: "The public DroneVisionProject repository is substantial. Model names, datasets, deployment setup and benchmark results are not claimed here until independently validated from the source.",
    role: "Computer vision exploration", stack: ["Python", "Computer vision", "Vision systems"], repo: `${github}/DroneVisionProject`, visual: "vision", status: "SOURCE AVAILABLE"
  },
  {
    id: "piper", number: "05", name: "Piper Chess Club", eyebrow: "A COMMUNITY, BUILT TO MOVE", category: "Community · Web experience",
    description: "A digital home for a chess community, its identity, events and competitive culture.",
    deeper: "Piper Chess Club is also part of Areeb's extracurricular leadership. The public repository is linked here; the club's actual event and leadership details can be updated as the season evolves.",
    role: "Club leadership & digital work", stack: ["Web development", "Community", "Chess"], repo: `${github}/piper-chess-club`, visual: "club", status: "COMMUNITY PROJECT"
  },
  {
    id: "offline", number: "06", name: "Offline Summarizer", eyebrow: "A LITTLE CLOSER TO THE DEVICE", category: "ML experiments · Local-first",
    description: "An experiment in bringing text summarisation closer to the device and away from always-on services.",
    deeper: "A public repository exists. The portfolio does not make a blanket privacy guarantee or performance claim; inspect the repository for the current implementation and supported runtime.",
    role: "Independent experiment", stack: ["Python", "NLP", "Local inference"], repo: `${github}/offline-summarizer`, visual: "data", status: "EXPERIMENT"
  },
  {
    id: "travel", number: "07", name: "AI Travel Agent", eyebrow: "FROM INTENT TO ITINERARY", category: "AI product · Full-stack",
    description: "An AI travel-agent project exploring how a natural-language request can become a more structured travel workflow.",
    deeper: "The public repository is discoverable from the GitHub profile. Specific APIs, live integrations, booking capability and model choices are not represented as production facts on this page.",
    role: "Product exploration", stack: ["AI", "Full-stack", "APIs"], repo: `${github}/ai-travel-agent`, visual: "travel", status: "SOURCE AVAILABLE"
  },
  {
    id: "newstrace", number: "08", name: "NewsTrace", eyebrow: "FOLLOW THE SOURCE", category: "Information tools · Python",
    description: "A project focused on following and presenting news information with a clear path back to its source.",
    deeper: "The repository metadata identifies a public Vercel homepage. Use the source and live deployment to inspect its current behaviour; no audience or accuracy metrics are claimed here.",
    role: "Independent project", stack: ["Python", "Web", "Information retrieval"], repo: `${github}/NewsTrace`, demo: "https://news-trace-pearl.vercel.app", visual: "terminal", status: "LIVE PROJECT"
  }
];

export const capabilities = [
  {
    id: "intelligence", number: "01", label: "Intelligence", sub: "AI · ML · agents",
    title: "Make intelligence useful.", body: "I like turning models, algorithms and data into tools that help people understand something, decide something or get something done.",
    bullets: ["AI-assisted workflows", "Autonomous agents & game strategy", "Computer vision and language tools"], micro: "THE THINKING LAYER", visual: "network"
  },
  {
    id: "products", number: "02", label: "Products", sub: "Interfaces · systems · APIs",
    title: "Build the whole thing.", body: "From the first interaction to the logic behind it, I enjoy connecting the parts into a product that feels coherent, useful and dependable.",
    bullets: ["Frontend and full-stack applications", "Developer tools and automation", "Data-informed product experiences"], micro: "THE PRODUCT LAYER", visual: "dashboard"
  },
  {
    id: "experiences", number: "03", label: "Experiences", sub: "Motion · interaction · craft",
    title: "Give technology a feeling.", body: "I care about the details between function and experience: motion, feedback, visual language and the small decisions that make software feel considered.",
    bullets: ["Interactive web experiences", "Motion-led interfaces", "Chess-inspired and experimental UI"], micro: "THE EXPERIENCE LAYER", visual: "motion"
  }
] as const;

export const toolkit = [
  "Python", "C++", "TypeScript", "JavaScript", "React", "Next.js", "FastAPI", "Flask", "AI / ML", "Computer Vision", "LLM APIs", "OpenRouter", "Algorithms", "Git & GitHub", "Data Science", "Automation", "CSS", "Node.js"
];

export const guideKnowledge = `You are Scout, the friendly portfolio guide on Areeb Khalid's personal website. Speak in concise, natural language. Do not invent achievements, metrics, job experience, awards, rankings, or project internals. Areeb Khalid is a second-year B.Tech Computer Science and Data Science student at Jamia Millia Islamia and President of Piper Chess Club. His interests include AI/ML, full-stack development, algorithms, competitive programming, developer tools, automation, data science, chess and creative technology. Public projects: KnightForge (C++ chess project; live demo https://areeb-coder.github.io/KnightForge/), Cambridge Battlecode bot work (strategy, bot implementations, local match tooling, replay inspection; no Elo or placement claims), WhatsApp Summarizer, Drone Vision Project, Piper Chess Club, Offline Summarizer, AI Travel Agent, and NewsTrace (live demo https://news-trace-pearl.vercel.app). GitHub profile: https://github.com/Areeb-coder. The site has sections: what I build, project lab, process, toolkit, about, FAQ and contact. Direct visitors to relevant sections and links. If asked about details not supported here, say they should inspect the linked repository or ask Areeb.`;
