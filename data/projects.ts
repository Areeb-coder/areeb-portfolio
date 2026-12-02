export type Project = {
  number: string;
  name: string;
  category: string;
  year: string;
  summary: string;
  detail: string;
  stack: string[];
  href: string;
  repo: string;
  accent: 'lime' | 'violet' | 'orange' | 'blue';
  featured?: boolean;
  facts: string[];
};

export const projects: Project[] = [
  {
    number: '01', name: 'LORELINE', category: 'AI / DEVELOPER INTELLIGENCE', year: '2026',
    summary: 'Understand the story behind every line.',
    detail: 'An engineering intelligence workspace that brings code structure and repository history together. It indexes symbols and imports, maps architecture, searches related code, surfaces change coupling, and traces file evolution through Git history.',
    stack: ['Python', 'TypeScript', 'FastAPI', 'Node.js', 'Mermaid', 'Git'],
    href: 'https://github.com/Areeb-coder/loreline-ai', repo: 'Areeb-coder/loreline-ai', accent: 'lime', featured: true,
    facts: ['Code & symbol indexing', 'Architecture maps and code search', 'Evidence-led Git history investigation']
  },
  {
    number: '02', name: 'KNIGHTFORGE', category: 'C++ / CHESS ENGINEERING', year: '2026',
    summary: 'A chess engine you can inspect, challenge, and play in the browser.',
    detail: 'A C++17 chess engine built around legal move generation, SAN, classical search, and UCI. Its browser player compiles the engine to WebAssembly, keeping move validation and search local to the browser.',
    stack: ['C++17', 'CMake', 'UCI', 'WebAssembly', 'JavaScript'],
    href: 'https://areeb-coder.github.io/KnightForge/', repo: 'Areeb-coder/KnightForge', accent: 'violet', featured: true,
    facts: ['Negamax, alpha-beta & iterative deepening', 'Quiescence search and transposition table', 'Perft and SAN regression tests']
  },
  {
    number: '03', name: 'BATTLECODE TOOLING', category: 'AUTOMATION / COMPETITIVE AGENTS', year: '2026',
    summary: 'Reproducible match evaluation for competitive agents.',
    detail: 'A Windows-oriented local matchmaker for Cambridge Battlecode workflows. It discovers configured bots and maps, plans side-balanced pairings, captures replays and logs, validates outcomes, and generates CSV/Excel reports.',
    stack: ['C++', 'PowerShell', 'Python', 'CAMBC CLI', 'Excel'],
    href: 'https://github.com/Areeb-coder/botmatchmaker', repo: 'Areeb-coder/botmatchmaker', accent: 'orange', featured: true,
    facts: ['Candidate-vs-all and all-pairs modes', 'Replay and manifest-aware output handling', 'Map-level and head-to-head reporting']
  },
  {
    number: '04', name: 'WRITERS PUB', category: 'FULL-STACK / OPEN SOURCE', year: '2026',
    summary: 'A writing ecosystem with AI critique and community feedback.',
    detail: 'A full-stack platform concept combining a rich-text studio, structured peer feedback, AI-assisted critique, and submission matchmaking. I created and maintained the project and prepared it for community contributions.',
    stack: ['Next.js', 'TypeScript', 'Express', 'PostgreSQL', 'pgvector', 'Redis'],
    href: 'https://writters-pub-tau.vercel.app/', repo: 'Areeb-coder/writers-pub', accent: 'blue',
    facts: ['TipTap / ProseMirror writing studio', 'AI critique and semantic matchmaking', 'GSSoC ’26 approved project listing; maintainer role stated in repository']
  },
  {
    number: '05', name: 'NEWSTRACE', category: 'DATA / WEB INTELLIGENCE', year: '2025',
    summary: 'Discover journalists and their coverage patterns.',
    detail: 'A Streamlit dashboard that accepts a news outlet or URL, discovers articles, extracts author information, optionally enriches profiles, and exports structured results for further analysis.',
    stack: ['Python', 'Streamlit', 'Playwright', 'BeautifulSoup', 'Pandas'],
    href: 'https://news-trace-pearl.vercel.app', repo: 'Areeb-coder/NewsTrace', accent: 'orange',
    facts: ['Parallel article collection', 'Author and profile extraction', 'CSV / JSON export']
  },
  {
    number: '06', name: 'WHATSAPP SUMMARIZER', category: 'AI / PRODUCTIVITY', year: '2025',
    summary: 'Turn long chat histories into readable summaries.',
    detail: 'A chat summarization project with separate backend and frontend directories. The public repository establishes its two-part structure and purpose; deeper implementation details are kept out until verified.',
    stack: ['Python', 'Frontend', 'Backend'],
    href: 'https://github.com/Areeb-coder/whatsapp-summarizer', repo: 'Areeb-coder/whatsapp-summarizer', accent: 'lime',
    facts: ['Separate frontend and backend directories', 'Summarization-focused workflow']
  }
];

export const skills = [
  { group: 'LANGUAGES', items: ['C++', 'Python', 'Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS'] },
  { group: 'APPLICATIONS', items: ['React', 'Next.js', 'Node.js', 'FastAPI', 'Flask', 'Tailwind CSS'] },
  { group: 'AI & DATA', items: ['OpenAI', 'Gemini', 'Claude', 'Hugging Face', 'Roboflow', 'Google Vision', 'NumPy', 'Pandas'] },
  { group: 'ENGINEERING', items: ['Git', 'GitHub', 'Linux', 'CMake', 'Firebase', 'Jupyter', 'WebAssembly', 'Playwright'] }
];
