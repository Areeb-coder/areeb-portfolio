"use client";

import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Menu, X, Command, Copy, Check, MoveUpRight } from "lucide-react";
import { experiments, projects } from "@/data/projects";

function ChessBoard() {
  const [selected, setSelected] = useState("e4");
  const [move, setMove] = useState(0);
  const squares = Array.from({ length: 64 }, (_, i) => {
    const row = Math.floor(i / 8), col = i % 8;
    return { row, col, id: `${"abcdefgh"[col]}${8-row}`, light: (row + col) % 2 === 0 };
  });
  const pieces: Record<string, string> = { a8:"♜", b8:"♞", c8:"♝", d8:"♛", e8:"♚", f8:"♝", g8:"♞", h8:"♜", a7:"♟", b7:"♟", c7:"♟", d7:"♟", e7:"♟", f7:"♟", g7:"♟", h7:"♟", a2:"♙", b2:"♙", c2:"♙", d2:"♙", e2:"♙", f2:"♙", g2:"♙", h2:"♙", a1:"♖", b1:"♘", c1:"♗", d1:"♕", e1:"♔", f1:"♗", g1:"♘", h1:"♖" };
  const moveList = ["e4", "Nf6", "d4", "g6", "Nc3", "Bg7", "Be3", "d6"];
  const advance = () => { const next = (move + 1) % moveList.length; setMove(next); setSelected(moveList[next]); };
  return <div className="board-shell" aria-label="Interactive chessboard motif">
    <div className="board-topline"><span>POSITION / 001</span><span>CLASSICAL STUDY</span></div>
    <div className="chess-board" role="grid" aria-label="Chessboard illustration">
      {squares.map(s => <button key={s.id} className={`square ${s.light ? "light" : "dark"} ${selected === s.id ? "chosen" : ""}`} onClick={() => setSelected(s.id)} aria-label={`Select ${s.id}`} title={s.id}>
        {pieces[s.id] && <span className={`piece ${s.row < 4 ? "black-piece" : "white-piece"}`}>{pieces[s.id]}</span>}
        {s.col === 0 && <small>{8-s.row}</small>}{s.row === 7 && <i>{"abcdefgh"[s.col]}</i>}
      </button>)}
    </div>
    <div className="board-footer"><span>MOVE SEQUENCE · {String(move + 1).padStart(2,"0")}/08</span><button onClick={advance}>PLAY NEXT MOVE <ArrowRight size={13}/></button></div>
  </div>;
}

function ProjectVisual({mark, accent, number}: {mark:string;accent:string;number:string}) {
  return <div className="project-visual" style={{"--project-accent":accent} as React.CSSProperties}>
    <div className="visual-grid" />
    <span className="visual-index">FIELD NOTE / {number}</span>
    <span className="visual-mark">{mark}</span>
    <span className="visual-orbit orbit-one"/><span className="visual-orbit orbit-two"/>
    <span className="visual-coordinate">AK—SYS<br/>0{number} / 06</span>
  </div>;
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeProject, setActiveProject] = useState("01");
  const [commandOpen, setCommandOpen] = useState(false);
  const email = "aareeb339@gmail.com";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setCommandOpen(v => !v); }
      if (e.key === "Escape") { setCommandOpen(false); setMenuOpen(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${email}`; }
  };

  const jump = (id: string) => { document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); setMenuOpen(false); setCommandOpen(false); };

  return <main>
    <div className="grain" aria-hidden="true" />
    <header className="site-header">
      <a href="#top" className="wordmark" aria-label="Areeb Khalid home"><span className="wordmark-symbol">A</span><span>AREEB KHALID<small>SOFTWARE / SYSTEMS / IDEAS</small></span></a>
      <nav className={`desktop-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
        <button onClick={() => jump("work")}>Work <span>01</span></button>
        <button onClick={() => jump("approach")}>Approach <span>02</span></button>
        <button onClick={() => jump("lab")}>Lab <span>03</span></button>
        <button onClick={() => jump("about")}>About <span>04</span></button>
        <button className="nav-contact" onClick={() => jump("contact")}>Let&apos;s talk <ArrowUpRight size={14}/></button>
      </nav>
      <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(v=>!v)}>{menuOpen ? <X/> : <Menu/>}</button>
      <button className="command-trigger" onClick={() => setCommandOpen(true)} title="Open command menu"><Command size={13}/><span>MENU</span><kbd>⌘ K</kbd></button>
    </header>

    <section className="hero" id="top">
      <div className="hero-kicker"><span className="status-dot"/> INDEPENDENTLY BUILDING · INDIA <span className="hero-date">PORTFOLIO / 2026</span></div>
      <div className="hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">SOFTWARE ENGINEER & CREATIVE TECHNOLOGIST</p>
          <h1>Ideas into<br/><em>engineered</em><br/>experiences<span className="hero-period">.</span></h1>
          <div className="hero-bottom">
            <p className="hero-intro">I&apos;m Areeb — a computer science student exploring the space between intelligent systems, thoughtful software, and things worth interacting with.</p>
            <div className="hero-actions"><button className="button-primary" onClick={() => jump("work")}>EXPLORE SELECTED WORK <ArrowDownRight size={16}/></button><a className="text-link" href="https://github.com/Areeb-coder" target="_blank" rel="noreferrer">GITHUB PROFILE <ArrowUpRight size={14}/></a></div>
          </div>
        </div>
        <div className="hero-art"><div className="art-label art-label-top">THINK IN SYSTEMS<br/>BUILD WITH INTENT</div><ChessBoard/><div className="art-label art-label-bottom">A LITTLE LOGIC.<br/>A LOT OF CURIOSITY.</div><div className="hero-coordinate-vertical">28° 33&apos; N / 77° 17&apos; E</div></div>
      </div>
      <div className="hero-rail"><span>SCROLL TO EXPLORE</span><div className="rail-line"/><span>01 — 04</span></div>
    </section>

    <section className="signal-strip" aria-label="Areas of exploration"><div className="signal-label">CURRENT CURIOSITIES</div><div className="signal-items"><span>ARTIFICIAL INTELLIGENCE</span><b>✳</b><span>ALGORITHMIC THINKING</span><b>✳</b><span>FULL-STACK SYSTEMS</span><b>✳</b><span>CREATIVE ENGINEERING</span></div></section>

    <section className="work-section section-wrap" id="work">
      <div className="section-heading"><div><p className="eyebrow">01 / SELECTED WORK</p><h2>Built to be<br/><em>used & explored.</em></h2></div><p className="section-aside">A small selection of projects and experiments. Each one starts with a question and gets shaped through code, iteration, and a healthy amount of curiosity.</p></div>
      <div className="project-list">
        {projects.map((p) => <article key={p.number} className={`project-row ${activeProject===p.number ? "project-active" : ""}`} onMouseEnter={() => setActiveProject(p.number)}>
          <div className="project-number">{p.number}<span> / 06</span></div>
          <div className="project-main"><p className="project-category">{p.category}</p><h3>{p.name}</h3><p className="project-description">{p.description}</p><p className="project-detail">{p.detail}</p><div className="tag-list">{p.stack.map(t=><span key={t}>{t}</span>)}</div><div className="project-links"><a href={p.repo} target="_blank" rel="noreferrer">SOURCE CODE <ArrowUpRight size={13}/></a>{p.demo && <a href={p.demo} target="_blank" rel="noreferrer">LIVE EXPERIENCE <ArrowUpRight size={13}/></a>}</div></div>
          <div className="project-art-wrap"><ProjectVisual mark={p.mark} accent={p.accent} number={p.number}/><span className="project-open" aria-hidden="true"><ArrowUpRight size={18}/></span></div>
        </article>)}
      </div>
      <div className="all-work"><span>MORE EXPERIMENTS LIVE ON GITHUB</span><a href="https://github.com/Areeb-coder?tab=repositories" target="_blank" rel="noreferrer">BROWSE ALL REPOSITORIES <ArrowUpRight size={14}/></a></div>
    </section>

    <section className="approach-section" id="approach">
      <div className="section-wrap approach-inner"><div className="section-heading"><div><p className="eyebrow">02 / HOW I THINK</p><h2>Curiosity is the<br/><em>starting point.</em></h2></div><p className="section-aside">I like working where ideas meet constraints: understanding the problem, choosing the right abstraction, then refining the details until the thing feels right.</p></div>
        <div className="approach-grid"><div className="approach-statement"><span className="big-quote">“</span><p>Good engineering is not about adding complexity. It&apos;s about making the hard parts feel clear.</p><span className="statement-caption">A PRINCIPLE I TRY TO BUILD BY</span></div><div className="principles">{[{n:"01",t:"Understand the problem",d:"Start with the user, the context, and the actual constraint — not the framework."},{n:"02",t:"Make the system make sense",d:"Prefer clear architecture, meaningful trade-offs, and code that can be reasoned about."},{n:"03",t:"Iterate with evidence",d:"Test assumptions, inspect behaviour, and improve what the results actually reveal."}].map(x=><div className="principle" key={x.n}><span>{x.n}</span><div><h3>{x.t}</h3><p>{x.d}</p></div><ArrowUpRight size={17}/></div>)}</div></div>
      </div>
    </section>

    <section className="lab-section section-wrap" id="lab">
      <div className="section-heading"><div><p className="eyebrow">03 / THE LAB</p><h2>Not everything<br/>needs a <em>roadmap.</em></h2></div><p className="section-aside">A space for questions that turn into prototypes. These themes connect the work I do today with the things I want to understand next.</p></div>
      <div className="lab-grid">{experiments.map((e,i)=><article className="lab-card" key={e.tag}><div className="lab-card-top"><span>{e.tag}</span><span>0{i+1}</span></div><div className={`lab-glyph glyph-${i+1}`} aria-hidden="true">{["⌘","♞","▤","◌"][i]}</div><h3>{e.title}</h3><p>{e.note}</p><span className="lab-card-foot">ONGOING INTEREST <span>↗</span></span></article>)}</div>
      <div className="stack-band"><span className="eyebrow">TOOLS I REACH FOR</span><div className="stack-cloud"><span>C++</span><span>Python</span><span>TypeScript</span><span>React</span><span>Next.js</span><span>FastAPI</span><span>Git</span><span>AI / ML</span><span>Data Science</span><span>Algorithms</span></div></div>
    </section>

    <section className="about-section" id="about"><div className="section-wrap about-inner"><div className="about-index"><p className="eyebrow">04 / A LITTLE CONTEXT</p><span className="about-monogram">AK<span>↗</span></span><span className="about-caption">COMPUTER SCIENCE<br/>MEETS CREATIVE PRACTICE</span></div><div className="about-copy"><h2>Grounded in computer science.<br/><em>Drawn to what&apos;s next.</em></h2><p>I&apos;m currently pursuing a B.Tech in Computer Science and Data Science at Jamia Millia Islamia. Outside coursework, I spend time building projects, studying algorithms, exploring AI, and learning by making.</p><p>Chess has shaped how I think about decisions and trade-offs. I also serve as President of the Piper Chess Club, where I get to bring people together around a shared love of the game.</p><div className="about-facts"><div><span>EDUCATION</span><strong>B.Tech · CS & Data Science</strong><small>Jamia Millia Islamia</small></div><div><span>COMMUNITY</span><strong>President · Piper Chess Club</strong><small>Chess, events & people</small></div></div><a href="https://github.com/Areeb-coder" className="inline-arrow" target="_blank" rel="noreferrer">A LITTLE MORE ON GITHUB <ArrowUpRight size={15}/></a></div></div></section>

    <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><p className="eyebrow">05 / THE NEXT MOVE</p><div className="contact-heading"><h2>Have a good<br/><em>problem to solve?</em></h2><a className="contact-orbit" href={`mailto:${email}`} aria-label="Email Areeb"><MoveUpRight size={31}/><span>LET&apos;S<br/>TALK</span></a></div><div className="contact-bottom"><p>I&apos;m always interested in thoughtful conversations, ambitious ideas, and projects where the details matter.</p><div className="contact-links"><button onClick={copyEmail}>{copied ? "EMAIL COPIED" : email} {copied ? <Check size={14}/> : <Copy size={14}/>}</button><a href="https://github.com/Areeb-coder" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={14}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={14}/></a></div></div></div></section>

    <footer className="site-footer"><a href="#top" className="footer-brand">AK<span>© 2026</span></a><span>DESIGNED WITH INTENT. BUILT WITH CURIOSITY.</span><a href="#top">BACK TO TOP ↑</a></footer>

    {commandOpen && <div className="command-backdrop" onMouseDown={(e)=>{if(e.target===e.currentTarget)setCommandOpen(false)}}><div className="command-modal" role="dialog" aria-modal="true" aria-label="Quick navigation"><div className="command-modal-head"><span><Command size={15}/> QUICK NAVIGATION</span><button onClick={()=>setCommandOpen(false)} aria-label="Close quick navigation"><X size={17}/></button></div>{[{id:"top",name:"Home",hint:"Introduction"},{id:"work",name:"Selected work",hint:"Projects & builds"},{id:"approach",name:"Approach",hint:"How I think"},{id:"lab",name:"The lab",hint:"Interests & experiments"},{id:"about",name:"About",hint:"Background"},{id:"contact",name:"Contact",hint:"Start a conversation"}].map((item,i)=><button className="command-item" key={item.id} onClick={()=>jump(item.id)}><span className="command-item-num">0{i+1}</span><strong>{item.name}</strong><small>{item.hint}</small><ArrowUpRight size={14}/></button>)}<div className="command-modal-foot">PRESS ESC TO CLOSE <kbd>⌘ K</kbd></div></div></div>}
  </main>;
}
