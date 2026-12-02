"use client";

import { useEffect, useState, type CSSProperties, type MouseEvent as ReactMouseEvent } from "react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, Check,
  ChevronDown, Code2, Command, Github, Mail, Menu, Sparkles, Terminal, X,
} from "lucide-react";
import { projects } from "@/data/projects";

type Capability = "intelligence" | "products" | "experiences";

const capabilities: Record<Capability, {
  number: string; label: string; descriptor: string; title: string;
  body: string; bullets: string[]; note: string; visual: string;
}> = {
  intelligence: {
    number: "01", label: "AI & intelligent systems", descriptor: "Models · agents · decision systems",
    title: "Make intelligence useful.",
    body: "I explore ways to turn models and algorithms into practical tools: systems that interpret information, support decisions, and do more than produce a convincing demo.",
    bullets: ["AI-assisted workflows", "Autonomous agents & game strategy", "Computer vision and language tools"],
    note: "THE THINKING LAYER", visual: "neural",
  },
  products: {
    number: "02", label: "Software & products", descriptor: "Interfaces · APIs · full-stack builds",
    title: "Build the whole thing.",
    body: "From a clear interface to the logic behind it, I enjoy connecting the parts into a product that feels coherent, dependable, and worth using.",
    bullets: ["Frontend and full-stack applications", "Developer tools and automation", "Data-informed product experiences"],
    note: "THE PRODUCT LAYER", visual: "product",
  },
  experiences: {
    number: "03", label: "Creative engineering", descriptor: "Interaction · motion · visual systems",
    title: "Give technology a feeling.",
    body: "I’m interested in the detail between function and experience: the motion, feedback, visual language, and small decisions that make software feel considered.",
    bullets: ["Interactive web experiences", "Motion-led interfaces", "Chess-inspired and experimental UI"],
    note: "THE EXPERIENCE LAYER", visual: "motion",
  },
};

const questions = [
  { q: "What kind of work are you interested in?", a: "I’m interested in software engineering, AI/ML, full-stack product development, developer tooling, and creative technology—especially work where the problem is interesting and the engineering has real purpose." },
  { q: "Are the projects on this site open source?", a: "Each project links to its public GitHub repository where one is available. Some also include a live demo. The repository is the best place to inspect implementation details and current status." },
  { q: "Can I collaborate with you?", a: "Yes. Reach out by email with a little context about the problem, project, or opportunity. I’m happy to start with a focused conversation." },
];

function CapabilityVisual({ type }: { type: string }) {
  if (type === "neural") return <div className="cap-visual neural-visual" aria-hidden="true">
    <div className="neural-orbit orbit-a"/><div className="neural-orbit orbit-b"/><div className="neural-orbit orbit-c"/>
    <div className="neural-core"><BrainCircuit size={42} strokeWidth={1.25}/></div>
    <span className="visual-chip chip-a">INPUT → CONTEXT</span><span className="visual-chip chip-b">REASON → ACT</span><span className="visual-chip chip-c">EVALUATE ↗</span>
    <i className="node node-a"/><i className="node node-b"/><i className="node node-c"/>
  </div>;
  if (type === "product") return <div className="cap-visual product-visual" aria-hidden="true">
    <div className="product-window"><div className="window-bar"><span/><span/><span/><b>WORKSPACE / 01</b></div><div className="window-layout"><div className="window-sidebar"><i/><i/><i/><i/></div><div className="window-content"><div className="window-title"><span>Overview</span><small>LIVE PREVIEW</small></div><div className="window-stat-row"><i/><i/><i/></div><div className="window-chart"><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/></div><div className="window-lines"><i/><i/><i/></div></div></div></div>
    <span className="visual-chip product-chip">DESIGN / BUILD / ITERATE</span>
  </div>;
  return <div className="cap-visual motion-visual" aria-hidden="true">
    <div className="motion-sun"/><div className="motion-ring ring-a"/><div className="motion-ring ring-b"/><div className="motion-ring ring-c"/>
    <div className="motion-cross cross-a"/><div className="motion-cross cross-b"/><div className="motion-cross cross-c"/>
    <span className="motion-word">FEEL<br/>THE<br/><em>DETAIL.</em></span><span className="motion-coordinate">INTERACTION STUDY / 003</span>
  </div>;
}

function ProjectArtwork({ mark, accent, number, name }: { mark: string; accent: string; number: string; name: string }) {
  return <div className={`project-art art-${number}`} style={{ "--art-accent": accent } as CSSProperties}>
    <div className="art-grid"/><div className="art-topline"><span>AK / PROJECT {number}</span><span>FIELD NOTE</span></div>
    <div className="art-center"><span>{mark}</span><small>{name}</small></div>
    <div className="art-coordinate">{number} — 06</div>
    <div className="art-ring art-ring-one"/><div className="art-ring art-ring-two"/>
  </div>;
}

export default function Portfolio() {
  const [activeCapability, setActiveCapability] = useState<Capability>("intelligence");
  const [openQuestion, setOpenQuestion] = useState<number>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = "aareeb339@gmail.com";
  const active = capabilities[activeCapability];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault(); setCommandOpen((value) => !value);
      }
      if (event.key === "Escape") { setCommandOpen(false); setMenuOpen(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false); setCommandOpen(false);
  };

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1700); }
    catch { window.location.href = `mailto:${email}`; }
  };

  return <main id="top">
    <div className="ambient-grid" aria-hidden="true"/><div className="grain" aria-hidden="true"/>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Areeb Khalid, home"><span className="brand-mark">a<span>✳</span></span><span className="brand-name">AREEB KHALID<small>ENGINEERING / IDEAS / PLAY</small></span></a>
      <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
        <button onClick={() => jump("what-i-build")}>What I build</button>
        <button onClick={() => jump("work")}>Selected work</button>
        <button onClick={() => jump("approach")}>Approach</button>
        <button onClick={() => jump("about")}>About</button>
        <button className="nav-cta" onClick={() => jump("contact")}>Let’s talk <ArrowUpRight size={14}/></button>
      </nav>
      <div className="header-tools"><button className="cmd-trigger" onClick={() => setCommandOpen(true)} aria-label="Open quick navigation"><Command size={13}/><span>QUICK NAV</span><kbd>⌘ K</kbd></button><button className="mobile-toggle" onClick={() => setMenuOpen((v) => !v)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X/> : <Menu/>}</button></div>
    </header>

    <section className="hero section-shell">
      <div className="hero-meta"><span className="live-indicator"><i/> OPEN TO INTERESTING PROBLEMS</span><span>BASED IN INDIA <b>·</b> PORTFOLIO / 2026</span></div>
      <div className="hero-grid">
        <div className="hero-content">
          <p className="eyebrow"><span>SOFTWARE ENGINEER</span><b>×</b><span>AI / ML</span><b>×</b><span>CREATIVE TECH</span></p>
          <h1>I build things<br/>that <em>think,</em><br/>work & feel<span className="lime-dot">.</span></h1>
          <div className="hero-bottomline"><p>I'm Areeb Khalid — a CS & Data Science student turning ideas into intelligent systems, useful software, and memorable digital experiences.</p><div className="hero-ctas"><button className="button-lime" onClick={() => jump("work")}>EXPLORE MY WORK <ArrowDownRight size={17}/></button><a className="under-link" href="https://github.com/Areeb-coder" target="_blank" rel="noreferrer">GITHUB PROFILE <ArrowUpRight size={14}/></a></div></div>
        </div>
        <div className="hero-art" aria-label="Interactive engineering illustration">
          <div className="hero-art-heading"><span>THOUGHT → PROTOTYPE → REALITY</span><span>AK / 001</span></div>
          <div className="hero-art-scene"><div className="scene-crosshair crosshair-one"/><div className="scene-crosshair crosshair-two"/><div className="scene-orbit scene-orbit-one"/><div className="scene-orbit scene-orbit-two"/><div className="scene-orbit scene-orbit-three"/><div className="scene-core"><span>♞</span><small>MAKE<br/>IT REAL</small></div><div className="scene-tag scene-tag-one"><BrainCircuit size={14}/> INTELLIGENCE</div><div className="scene-tag scene-tag-two"><Code2 size={14}/> ENGINEERING</div><div className="scene-tag scene-tag-three"><Sparkles size={14}/> EXPERIENCE</div><div className="scene-coordinate">28° 33' N<br/>77° 17' E</div></div>
          <div className="hero-art-footer"><span>CURIOUS BY DEFAULT</span><span>BUILT WITH INTENT <i>✳</i></span></div>
        </div>
      </div>
      <div className="hero-bottom-meta"><span>SCROLL TO EXPLORE <ArrowDownRight size={13}/></span><span>01 — 05</span></div>
    </section>

    <div className="ticker" aria-label="Areas of interest"><div className="ticker-track">{Array.from({ length: 2 }).map((_, i) => <span className="ticker-group" key={i}>ARTIFICIAL INTELLIGENCE <b>✳</b> AGENT SYSTEMS <b>✳</b> FULL-STACK ENGINEERING <b>✳</b> ALGORITHMS & CHESS <b>✳</b> CREATIVE DEVELOPMENT <b>✳</b> OPEN-SOURCE SOFTWARE <b>✳</b></span>)}</div></div>

    <section className="build-section section-shell" id="what-i-build">
      <div className="section-intro"><div><p className="eyebrow">01 / WHAT I BUILD</p><h2>Not just code.<br/><em>Connected thinking.</em></h2></div><p className="intro-copy">I like the space where software, intelligence, and design meet. Three ways that curiosity tends to show up in my work.</p></div>
      <div className="capability-layout">
        <div className="capability-list" role="tablist" aria-label="Areas of work">
          {(Object.keys(capabilities) as Capability[]).map((key) => <button key={key} role="tab" aria-selected={activeCapability === key} className={activeCapability === key ? "capability-tab active" : "capability-tab"} onClick={() => setActiveCapability(key)}><span>{capabilities[key].number}</span><strong>{capabilities[key].label}</strong><ArrowUpRight size={17}/><small>{capabilities[key].descriptor}</small></button>)}
        </div>
        <article className="capability-detail" role="tabpanel" key={activeCapability}>
          <div className="capability-copy"><span className="micro-label">{active.number} / {active.note}</span><h3>{active.title}</h3><p>{active.body}</p><ul>{active.bullets.map(item => <li key={item}><i/> {item}</li>)}</ul></div>
          <CapabilityVisual type={active.visual}/>
          <div className="capability-foot"><span>INTERESTS IN PRACTICE</span><span>SELECT A DISCIPLINE ↗</span></div>
        </article>
      </div>
    </section>

    <section className="work-section section-shell" id="work">
      <div className="section-intro work-intro"><div><p className="eyebrow">02 / SELECTED WORK</p><h2>Built, tested &<br/><em>put into motion.</em></h2></div><p className="intro-copy">A selection of projects, experiments, and engineering work. Open the source to explore the implementation and current state.</p></div>
      <div className="work-grid">
        {projects.map((project, index) => <article className={`work-card work-card-${index + 1}`} key={project.number}>
          <a className="work-card-link" href={project.repo} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>
            <ProjectArtwork mark={project.mark} accent={project.accent} number={project.number} name={project.name}/>
            <div className="work-card-info"><div className="work-card-top"><span>{project.category}</span><span>{project.number} / 06</span></div><h3>{project.name}<ArrowUpRight size={20}/></h3><p>{project.description}</p><div className="work-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div>
          </a>
          {project.demo && <a className="demo-link" href={project.demo} target="_blank" rel="noreferrer">OPEN LIVE DEMO <ArrowUpRight size={13}/></a>}
        </article>)}
      </div>
      <div className="work-bottom"><span>MORE REPOSITORIES, EXPERIMENTS & SOURCE CODE</span><a href="https://github.com/Areeb-coder?tab=repositories" target="_blank" rel="noreferrer">EXPLORE THE GITHUB PROFILE <ArrowUpRight size={14}/></a></div>
    </section>

    <section className="team-section section-shell" id="approach">
      <div className="section-intro"><div><p className="eyebrow">03 / HOW I WORK</p><h2>Think clearly.<br/><em>Build deliberately.</em></h2></div><p className="intro-copy">I’m drawn to the full process: understanding what matters, shaping a system, and improving it through real feedback.</p></div>
      <div className="process-grid">
        <article className="process-card process-card-feature"><div className="process-number">01 <span>· DEFINE</span></div><div className="process-icon"><Terminal size={27}/></div><h3>Start with<br/>the actual problem.</h3><p>Get specific about the goal, the constraints, and what a useful outcome should look like before reaching for a tool.</p><span className="process-tag">CLARITY OVER NOISE</span></article>
        <article className="process-card"><div className="process-number">02 <span>· DESIGN</span></div><div className="process-icon"><BrainCircuit size={27}/></div><h3>Make the pieces<br/>work together.</h3><p>Choose appropriate abstractions, connect the right components, and keep the architecture understandable.</p><span className="process-tag">SYSTEMS OVER PATCHES</span></article>
        <article className="process-card"><div className="process-number">03 <span>· ITERATE</span></div><div className="process-icon"><ArrowRight size={27}/></div><h3>Test, learn,<br/>make it better.</h3><p>Inspect behaviour, challenge assumptions, and refine the result based on evidence—not vanity metrics.</p><span className="process-tag">PROGRESS OVER THEATRE</span></article>
      </div>
    </section>

    <section className="profile-section" id="about"><div className="section-shell profile-layout">
      <div className="profile-left"><p className="eyebrow">04 / A LITTLE CONTEXT</p><div className="profile-monogram">AK<span>✳</span></div><span className="profile-caption">COMPUTER SCIENCE<br/>× CREATIVE CURIOSITY</span></div>
      <div className="profile-right"><p className="profile-kicker">THE PERSON BEHIND THE BUILDS</p><h2>Engineer by study.<br/><em>Builder by instinct.</em></h2><p>I'm pursuing a B.Tech in Computer Science and Data Science at Jamia Millia Islamia. Outside coursework, I spend time exploring AI, algorithms, product development, and the details that make an interface feel considered.</p><p>Chess is a recurring thread in how I think: pattern recognition, patience, trade-offs, and learning from every position. I also serve as President of the Piper Chess Club, where technology and community meet.</p>
        <div className="profile-facts"><div><span>EDUCATION</span><strong>B.Tech · CS & Data Science</strong><small>Jamia Millia Islamia</small></div><div><span>COMMUNITY</span><strong>President · Piper Chess Club</strong><small>Leadership & chess events</small></div></div>
        <a className="dark-link" href="https://github.com/Areeb-coder" target="_blank" rel="noreferrer">GET TO KNOW MY WORK <ArrowUpRight size={15}/></a>
      </div>
    </div></section>

    <section className="faq-section section-shell">
      <div className="faq-heading"><p className="eyebrow">05 / A FEW ANSWERS</p><h2>Good questions.<br/><em>Clear answers.</em></h2></div>
      <div className="faq-list">{questions.map((item, index) => <article className={`faq-item ${openQuestion === index ? "open" : ""}`} key={item.q}><button aria-expanded={openQuestion === index} onClick={() => setOpenQuestion(openQuestion === index ? -1 : index)}><span>{item.q}</span><ChevronDown size={18}/></button>{openQuestion === index && <p>{item.a}</p>}</article>)}</div>
    </section>

    <section className="contact-section section-shell" id="contact"><div className="contact-topline"><span className="live-indicator"><i/> OPEN TO GOOD CONVERSATIONS</span><span>END OF PAGE / START OF SOMETHING</span></div><div className="contact-title"><p className="eyebrow">HAVE A THOUGHT, IDEA OR OPPORTUNITY?</p><h2>Let's make<br/><em>something matter.</em></h2><a className="contact-stamp" href={`mailto:${email}`}><Mail size={25}/><span>START A<br/>CONVERSATION</span><ArrowUpRight size={18}/></a></div><div className="contact-bottom"><p>Have a project in mind, want to collaborate, or just want to talk about something interesting? My inbox is open.</p><div className="contact-actions"><a href={`mailto:${email}`}><Mail size={15}/> {email} <ArrowUpRight size={13}/></a><button onClick={copyEmail}>{copied ? <Check size={14}/> : <span className="copy-symbol">⧉</span>}{copied ? "COPIED" : "COPY EMAIL"}</button><a href="https://github.com/Areeb-coder" target="_blank" rel="noreferrer"><Github size={15}/> GITHUB <ArrowUpRight size={13}/></a></div></div></section>

    <footer className="site-footer"><a className="footer-brand" href="#top">a<span>✳</span></a><span>DESIGNED TO THINK. BUILT TO WORK. / © 2026 AREEB KHALID</span><a href="#top">BACK TO TOP ↑</a></footer>

    {commandOpen && <div className="command-backdrop" role="presentation" onClick={() => setCommandOpen(false)}><div className="command-modal" role="dialog" aria-modal="true" aria-label="Quick navigation" onClick={(event: ReactMouseEvent<HTMLDivElement>) => event.stopPropagation()}><div className="command-modal-head"><span><Command size={14}/> QUICK NAVIGATION</span><button onClick={() => setCommandOpen(false)} aria-label="Close"><X size={16}/></button></div>{[{label:"What I build",id:"what-i-build"},{label:"Selected work",id:"work"},{label:"How I work",id:"approach"},{label:"About Areeb",id:"about"},{label:"Contact",id:"contact"}].map((item,index)=><button className="command-item" key={item.id} onClick={() => jump(item.id)}><span>{String(index + 1).padStart(2,"0")}</span><strong>{item.label}</strong><ArrowUpRight size={15}/></button>)}<div className="command-modal-foot"><span>CHOOSE A DESTINATION</span><kbd>ESC TO CLOSE</kbd></div></div></div>}
  </main>;
}
