'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUpRight, Command, Github, Linkedin, Mail, Menu, MoveUpRight, X, Terminal, Sparkles, CircleDot, ChevronRight, ExternalLink } from 'lucide-react';
import { projects, skills, type Project } from '@/data/projects';

const nav = [
  ['Work', '#work'], ['Lab notes', '#lab'], ['About', '#about'], ['Contact', '#contact']
];

function useClock() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date()));
    update(); const id = window.setInterval(update, 30_000); return () => window.clearInterval(id);
  }, []);
  return time;
}

function ChessMark() {
  return <svg className="chess-mark" viewBox="0 0 240 240" role="img" aria-label="Abstract chess knight mark">
    <defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="currentColor" strokeOpacity=".16" strokeWidth=".7"/></pattern></defs>
    <circle cx="120" cy="120" r="105" fill="url(#grid)" stroke="currentColor" strokeOpacity=".25"/>
    <path d="M73 177h103v9H73zM85 162h85v11H85zM94 154c5-19 0-34-10-48l19-40c6-13 21-18 33-9l15 12 1 22 18 20c10 11 12 25 7 43H94z" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round"/>
    <path d="M104 77l24 10-11 15-18-10M140 101l19 22-19 8-15-16" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
    <circle cx="139" cy="83" r="3.5" fill="currentColor"/>
    <path d="M51 120h18M171 120h18M120 51v18M120 171v18" stroke="currentColor" strokeOpacity=".4"/>
  </svg>;
}

function ProjectVisual({ project, index }: { project: Project; index: number }) {
  if (project.name === 'KNIGHTFORGE') return <div className="visual visual-chess" aria-label="Abstract chessboard project artwork">
    <div className="chess-coordinate top">A B C D E F G H</div>
    <div className="mini-board">{Array.from({ length: 64 }, (_, i) => <span key={i} className={(Math.floor(i / 8) + i % 8) % 2 ? 'dark-square' : 'light-square'}>{[1, 6, 8, 10, 18, 23, 40, 45, 51, 54, 57, 62].includes(i) ? <b>{['♜','♞','♝','♛','♚','♟'][i % 6]}</b> : null}</span>)}</div>
    <div className="visual-stamp"><span>ENGINE / 017</span><strong>64</strong><span>SQUARES · ONE BOARD</span></div>
    <div className="chess-coordinate bottom">LOCAL SEARCH / WASM BUILD</div>
  </div>;
  if (project.name === 'LORELINE') return <div className="visual visual-lore" aria-label="Abstract code dependency graph artwork">
    <div className="code-window"><div className="window-bar"><i/><i/><i/><span>repository.map</span></div><div className="code-lines"><span>01</span><b>import</b> <em>Architecture</em> <b>from</b> <i>'./core'</i><span>02</span><b>index</b>(repo.symbols)<span>03</span><b>trace</b>(commit.history)<span>04</span><b>map</b>(dependencies)</div></div>
    <svg viewBox="0 0 420 270" className="node-map"><path d="M50 130L145 70L245 112L350 52M145 70L160 205L245 112L330 205"/><g><circle cx="50" cy="130" r="12"/><circle cx="145" cy="70" r="17"/><circle cx="245" cy="112" r="22"/><circle cx="350" cy="52" r="12"/><circle cx="160" cy="205" r="10"/><circle cx="330" cy="205" r="15"/></g></svg>
    <span className="visual-index">GRAPH / 001</span>
  </div>;
  if (project.name === 'BATTLECODE TOOLING') return <div className="visual visual-battle" aria-label="Tournament match matrix artwork">
    <div className="battle-head"><span>SIMULATION / MATCH MATRIX</span><span>ROUND 06</span></div>
    <div className="match-grid">{Array.from({ length: 48 }, (_, i) => <i key={i} className={i % 11 === 0 || i % 7 === 0 ? 'win' : i % 5 === 0 ? 'draw' : ''}/>)}</div>
    <div className="battle-foot"><strong>BOT / MAP</strong><span>RUN → VALIDATE → REPORT</span></div>
  </div>;
  if (project.name === 'WRITERS PUB') return <div className="visual visual-writers" aria-label="Editorial writing interface artwork"><div className="paper-sheet"><small>THE WRITER’S ROOM / VOL. 01</small><div className="serif-lines">Stories<br/>deserve<br/><i>structure.</i></div><div className="paper-footer"><span>Draft · 04</span><span>AI CRITIQUE ACTIVE</span></div></div><div className="annotation">↗ margin notes<br/><b>voice / pacing / shape</b></div></div>;
  if (project.name === 'NEWSTRACE') return <div className="visual visual-news" aria-label="Article and author extraction artwork"><div className="news-top"><span>FIELD REPORT / 08:42</span><span>LIVE INDEX</span></div><div className="news-title">WHO<br/><i>WROTE</i><br/>THIS?</div><div className="news-lines"><i/><i/><i/><i/></div><div className="author-chip"><span>AUTHOR DETECTED</span><b>↗ PROFILE</b></div></div>;
  return <div className="visual visual-chat" aria-label="Conversation summary artwork"><div className="chat-bubble left">Can someone send the latest notes?</div><div className="chat-bubble right">Here’s the recap from the thread.</div><div className="summary-card"><span>THREAD SUMMARY</span><strong>12 messages → 4 key points</strong><small>Decisions · Actions · Context</small></div></div>;
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  return <article className={`project-card accent-${project.accent} ${project.featured ? 'is-featured' : ''}`}>
    <button className="project-open" onClick={() => onOpen(project)} aria-label={`View ${project.name} project details`}>
      <div className="project-art"><ProjectVisual project={project} index={index}/><span className="art-open"><ArrowUpRight size={18}/></span></div>
      <div className="project-copy">
        <div className="project-meta"><span>{project.number} / {project.category}</span><span>{project.year}</span></div>
        <h3>{project.name}</h3><p>{project.summary}</p>
        <div className="project-bottom"><span>{project.stack.slice(0, 3).join(' · ')}</span><span className="view-link">Explore <ArrowUpRight size={14}/></span></div>
      </div>
    </button>
  </article>;
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey); document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);
  return <div className="dialog-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
      <div className="dialog-head"><span>{project.number} / PROJECT FILE</span><button className="icon-button" onClick={onClose} aria-label="Close project details"><X/></button></div>
      <div className="dialog-visual"><ProjectVisual project={project} index={0}/></div>
      <div className="dialog-content"><p className="eyebrow">{project.category} · {project.year}</p><h2 id="dialog-title">{project.name}</h2><p className="dialog-summary">{project.summary}</p><p className="dialog-detail">{project.detail}</p>
        <div className="dialog-facts"><h4>ENGINEERING NOTES</h4>{project.facts.map(f => <div key={f}><CircleDot size={13}/>{f}</div>)}</div>
        <div className="dialog-stack">{project.stack.map(s => <span key={s}>{s}</span>)}</div>
        <div className="dialog-actions"><a className="button button-dark" href={project.href} target="_blank" rel="noreferrer">Visit project <ExternalLink size={15}/></a><a className="button button-line" href={`https://github.com/${project.repo}`} target="_blank" rel="noreferrer">Source code <Github size={15}/></a></div>
      </div>
    </section>
  </div>;
}

function TerminalPanel() {
  const commands = useMemo<Record<string, string>>(() => ({
    help: 'Available commands: about, work, lab, stack, contact, github, clear',
    about: 'Areeb Khalid — software engineer, AI developer, and computer science student at Jamia Millia Islamia.',
    work: 'Selected work: LORELINE · KNIGHTFORGE · BATTLECODE TOOLING · WRITERS PUB · NEWSTRACE.',
    lab: 'Current interests: intelligent systems, chess search, developer tooling, automation, and experimental interfaces.',
    stack: 'C++ · Python · TypeScript · React · Next.js · FastAPI · Node.js · Git',
    contact: 'Email: add your preferred public email to data/profile.ts before publishing.',
    github: 'Opening github.com/Areeb-coder'
  }), []);
  const [history, setHistory] = useState<string[]>(['AREEB / INTERACTIVE SHELL v1.0', 'Type `help` to see available commands.']);
  const [value, setValue] = useState('');
  const run = (e: React.FormEvent) => {
    e.preventDefault(); const cmd = value.trim().toLowerCase(); if (!cmd) return;
    if (cmd === 'clear') setHistory([]);
    else if (cmd === 'github') { window.open('https://github.com/Areeb-coder', '_blank', 'noopener,noreferrer'); setHistory(h => [...h, `> ${cmd}`, commands.github]); }
    else setHistory(h => [...h, `> ${cmd}`, commands[cmd] ?? `Command not found: ${cmd}. Type help.`]);
    setValue('');
  };
  return <div className="terminal-panel"><div className="terminal-top"><div><i/><i/><i/></div><span><Terminal size={13}/> areeb@lab — zsh</span><span>LOCAL SESSION</span></div><div className="terminal-history" aria-live="polite">{history.map((line, i) => <p key={`${line}-${i}`} className={line.startsWith('>') ? 'command-line' : ''}>{line}</p>)}</div><form onSubmit={run} className="terminal-input"><label htmlFor="terminal-command">$</label><input id="terminal-command" value={value} onChange={e => setValue(e.target.value)} placeholder="try: work" autoComplete="off"/><button type="submit" aria-label="Run command"><ArrowUpRight size={17}/></button></form></div>;
}

export default function Portfolio() {
  const time = useClock();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [copied, setCopied] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 4);

  const copyEmail = async () => {
    const email = 'ADD_YOUR_EMAIL';
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${email}`; }
  };

  return <main>
    <div className="announcement"><span className="live-dot"/> AVAILABLE FOR SELECT COLLABORATIONS <span className="announce-right">INDEPENDENTLY BUILT · INDIA {time && `· ${time} IST`}</span></div>
    <header className="site-header">
      <a href="#top" className="wordmark" aria-label="Areeb Khalid home"><span className="wordmark-icon">A<span>K</span></span><span>AREEB KHALID<small>ENGINEERING / CREATIVE SYSTEMS</small></span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>{nav.map(([label, href], i) => <a key={href} href={href} onClick={() => setMenuOpen(false)}><small>0{i + 1}</small>{label}</a>)}<a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <ArrowUpRight size={14}/></a></nav>
      <button className="mobile-menu" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero section-wrap" id="top">
      <div className="hero-topline"><span>PORTFOLIO / 2026</span><span>SOFTWARE ENGINEER · CREATIVE TECHNOLOGIST</span></div>
      <div className="hero-grid">
        <div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line"/> BUILDING SYSTEMS THAT THINK, MOVE & CONNECT</p>
          <h1>Ideas into<br/><em>working</em> systems<span className="hero-period">.</span></h1>
          <div className="hero-description"><p>I’m Areeb — a software engineer in the making, exploring the space between intelligent software, thoughtful engineering, and expressive digital experiences.</p><div className="hero-ctas"><a href="#work" className="button button-dark">Explore selected work <ArrowDownRight size={16}/></a><a href="#about" className="text-link">A little about me <ArrowUpRight size={15}/></a></div></div>
        </div>
        <div className="hero-art"><div className="hero-art-top"><span>FIG. 01 / KNIGHT STUDY</span><span>∞</span></div><div className="hero-art-center"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><ChessMark/><span className="art-cross cross-one">+</span><span className="art-cross cross-two">+</span><span className="art-coordinate coord-a">28° 33′ N</span><span className="art-coordinate coord-b">77° 17′ E</span></div><div className="hero-art-bottom"><span>LOGIC / STRUCTURE / PLAY</span><span className="scroll-cue"><ArrowDown size={14}/> SCROLL TO EXPLORE</span></div></div>
      </div>
      <div className="hero-bottomline"><span>BASED IN NEW DELHI, INDIA</span><span>CURIOUS BY DESIGN. PRECISE BY DEFAULT.</span><span>SCROLL <ArrowDown size={12}/></span></div>
    </section>

    <section className="intro-strip"><div className="section-wrap intro-inner"><span className="strip-index">01 — THE PRACTICE</span><p>I like the hard part: understanding a problem deeply, finding the right abstraction, and turning it into something people can actually use.</p><span className="strip-aside">THINK → BUILD → TEST → REFINE</span></div></section>

    <section className="work-section section-wrap" id="work">
      <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> 02 / SELECTED WORK</p><h2>Things I’ve<br/><em>put into motion.</em></h2></div><p className="section-heading-note">A selection of systems, experiments, and products. Each one starts with a question worth solving.</p></div>
      <div className="project-grid">{visibleProjects.map((p, i) => <ProjectCard key={p.name} project={p} index={i} onOpen={setActiveProject}/>)}</div>
      <div className="work-footer"><span>{projects.length.toString().padStart(2, '0')} PROJECTS / IN PROGRESS INCLUDED</span><button className="text-link" onClick={() => setShowAll(v => !v)}>{showAll ? 'Show selected' : 'View all projects'} <ArrowUpRight size={15}/></button></div>
    </section>

    <section className="lab-section" id="lab"><div className="section-wrap lab-wrap">
      <div className="section-heading lab-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> 03 / THE ENGINEERING LAB</p><h2>Curiosity, in<br/><em>working order.</em></h2></div><p className="section-heading-note">Not everything needs to become a product. Some ideas deserve a test bench, a few iterations, and a closer look.</p></div>
      <div className="lab-grid"><div className="lab-left"><div className="lab-number">LAB / 001</div><h3>A small window<br/>into how I think.</h3><p>Explore the command line for a compact index of my work, interests, and technical focus. It’s a playful interface, not a gate — everything is available elsewhere on the page too.</p><div className="lab-stamp"><Command size={17}/><span>NO ROOT ACCESS REQUIRED</span></div></div><TerminalPanel/></div>
      <div className="experiment-row"><div><span>ONGOING INTERESTS</span><strong>Chess search & evaluation</strong><small>Move generation · search trees · reproducible tests</small></div><div><span>ONGOING INTERESTS</span><strong>AI-assisted engineering</strong><small>Code intelligence · useful automation · grounded context</small></div><div><span>ONGOING INTERESTS</span><strong>Creative interfaces</strong><small>Spatial systems · motion · interaction design</small></div></div>
    </div></section>

    <section className="about-section section-wrap" id="about">
      <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> 04 / THE PERSON BEHIND THE BUILDS</p><h2>Engineer by study.<br/><em>Builder by habit.</em></h2></div><p className="section-heading-note">Grounded in computer science, motivated by the urge to make ideas real.</p></div>
      <div className="about-grid"><div className="about-statement"><p className="large-quote">“I build things to perfection and pitch them even better.”</p><span>— A PERSONAL WORKING PRINCIPLE</span><div className="about-rule"/><p className="about-body">I’m currently pursuing a B.Tech in Computer Science & Data Science at Jamia Millia Islamia. Outside coursework, I spend time building AI-powered applications, exploring algorithms, experimenting with chess engines, and contributing to open-source software.</p></div>
        <div className="about-details"><div className="detail-block"><span>EDUCATION</span><strong>Jamia Millia Islamia</strong><p>B.Tech · Computer Science & Data Science</p><small>2025 — PRESENT / YEAR 02</small></div><div className="detail-block"><span>LEADERSHIP</span><strong>Piper Chess Club</strong><p>President · student-led chess community</p><small>LEADERSHIP / COMMUNITY</small></div><div className="detail-block"><span>OPEN SOURCE</span><strong>Writers Pub · GSSoC ’26</strong><p>Project creator and maintainer; coordinated external contributions.</p><small>8 LABELLED MERGED PRs / 7 EXTERNAL CONTRIBUTORS*</small></div><p className="fine-print">*As stated in the repository README; label-based repository activity, not a claim of personal contributor points.</p></div></div>
    </section>

    <section className="stack-section"><div className="section-wrap stack-wrap"><div className="stack-title"><p className="eyebrow"><span className="eyebrow-line"/> 05 / TOOLS OF THE TRADE</p><h2>Tools are choices.<br/><em>Not identity.</em></h2><p>Technologies I’ve worked with across projects and experiments. The tool follows the problem.</p></div><div className="stack-groups">{skills.map(group => <div className="stack-group" key={group.group}><span>{group.group}</span><div>{group.items.map(item => <b key={item}>{item}</b>)}</div></div>)}</div></div></section>

    <section className="contact-section" id="contact"><div className="section-wrap contact-wrap"><p className="eyebrow"><span className="eyebrow-line"/> 06 / START A CONVERSATION</p><div className="contact-main"><h2>Have a good<br/><em>problem?</em></h2><div className="contact-side"><p>I’m interested in thoughtful collaborations, interesting engineering challenges, and conversations with people who like making things.</p><a href="mailto:ADD_YOUR_EMAIL" className="contact-email">Let’s make something matter <ArrowUpRight size={20}/></a><div className="contact-links"><button onClick={copyEmail}><Mail size={15}/>{copied ? 'Copied email' : 'Copy email'}</button><a href="https://github.com/Areeb-coder" target="_blank" rel="noreferrer"><Github size={15}/>GitHub <ArrowUpRight size={12}/></a><a href="https://www.linkedin.com/in/areeb-khalid-960262379/" target="_blank" rel="noreferrer"><Linkedin size={15}/>LinkedIn <ArrowUpRight size={12}/></a></div></div></div><div className="contact-foot"><span>AREEB KHALID / 2026</span><span>BUILT WITH INTENTION, NOT A TEMPLATE.</span><a href="#top">BACK TO TOP ↑</a></div></div></section>
    <footer className="site-footer"><span>© 2026 AREEB KHALID</span><span>DESIGNED & ENGINEERED WITH CARE</span><span>NEW DELHI / INDIA</span></footer>
    {activeProject && <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)}/>}
  </main>;
}
