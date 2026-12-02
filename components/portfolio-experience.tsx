"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent, type CSSProperties, type ReactNode } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, Bot, Check,
  ChevronDown, ChevronRight, CircleHelp, Code2, Command, ExternalLink, Github, Globe2,
  Mail, Menu, MessageCircle, Minus, MoveUpRight, Play, Plus, Send, Sparkles, Terminal,
  Volume2, VolumeX, X, Zap
} from "lucide-react";
import { capabilities, github, projects, toolkit, type Project } from "@/data/portfolio";

type AssistantMessage = { role: "user" | "assistant"; content: string };
type TourStep = { id: string; title: string; message: string; action: string };

const tourSteps: TourStep[] = [
  { id: "top", title: "The starting point", message: "This is Areeb's digital front door: software engineering, AI experiments and creative technology, all in one place. The headline is the short version; the rest of the page is the evidence.", action: "Explore what I build" },
  { id: "capabilities", title: "Three ways of thinking", message: "Areeb's work clusters around intelligence, products and experiences. Pick a tab to see how each discipline shows up in his projects and interests.", action: "Meet the lab crew" },
  { id: "crew", title: "The lab crew", message: "This cast is made from real projects, not fictional employees. Each card gives a quick read on a build and opens the matching project file.", action: "Open the project index" },
  { id: "lab", title: "The project lab", message: "This is the workbench. Open any project to read the short case note, then jump to its source or live demo. Details stay honest where the public repository has not been audited line by line.", action: "See how he works" },
  { id: "process", title: "The build loop", message: "The approach is simple: understand the problem, shape a system and test the result. The loop matters more than the tool of the week.", action: "Explore the toolkit" },
  { id: "toolkit", title: "Tools, not trophies", message: "These are the languages, frameworks and areas Areeb has worked with or is exploring. No made-up percentage bars—just the toolbox.", action: "A little context" },
  { id: "about", title: "The person behind it", message: "Areeb is a second-year B.Tech Computer Science and Data Science student at Jamia Millia Islamia and President of Piper Chess Club. Chess is a recurring influence on how he approaches systems and decisions.", action: "Get in touch" },
  { id: "faq", title: "A few useful answers", message: "The FAQ covers project links, collaboration and how Scout works. The assistant can also answer questions while you browse.", action: "Get in touch" },
  { id: "contact", title: "Your move", message: "That is the tour. Reach out through GitHub, explore a repository, or use the contact link if an email address has been configured by Areeb.", action: "Finish the tour" }
];

const faqs = [
  { q: "What kind of developer is Areeb?", a: "Areeb is a computer science and data science student interested in software engineering, AI/ML, full-stack products, developer tools, algorithms and creative technology. He likes work that connects solid engineering with a clear user experience." },
  { q: "Which projects should I explore first?", a: "Start with KnightForge for the interactive chess angle, Cambridge Battlecode for autonomous strategy and optimisation, then WhatsApp Summarizer or Drone Vision for applied AI and computer-vision directions." },
  { q: "Are these projects open source?", a: "The project cards link to public GitHub repositories wherever available. Each repository is the source of truth for implementation details and its current state. A live demo is linked when one is known." },
  { q: "Can I collaborate with Areeb?", a: "Yes. The best first step is to reach out through GitHub with a little context about the project, problem or opportunity. A configured email contact also appears in the footer." },
  { q: "Is the floating assistant a real AI?", a: "The guide can navigate the page and answer a curated set of portfolio questions without any API key. To enable open-ended AI replies, add an OpenRouter key to the server-side environment settings. The key is never sent to the browser." }
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

function ArrowLink({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  return <a className="arrow-link" href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>{children}<MoveUpRight size={15}/></a>;
}

function ScoutMark({ mood = "idle", compact = false }: { mood?: "idle" | "hello" | "thinking" | "speaking"; compact?: boolean }) {
  return <div className={`scout-mark scout-${mood} ${compact ? "scout-compact" : ""}`} aria-hidden="true">
    <svg viewBox="0 0 112 112" role="presentation">
      <defs>
        <linearGradient id="scoutBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffef0"/><stop offset="1" stopColor="#d9d49a"/></linearGradient>
        <linearGradient id="scoutGlass" x1="0" y1="0" x2="0.8" y2="1"><stop offset="0" stopColor="#1e241a"/><stop offset="1" stopColor="#566044"/></linearGradient>
      </defs>
      <ellipse cx="55" cy="99" rx="30" ry="6" fill="#11130d" opacity=".18"/>
      <path d="M34 32 26 20l13 2 7-10 9 9 10-9 5 13 13 4-8 11" fill="#d9e65c" stroke="#11130d" strokeWidth="3" strokeLinejoin="round"/>
      <path d="M25 49c0-18 13-31 31-31s31 13 31 31v25c0 15-12 24-31 24S25 89 25 74Z" fill="url(#scoutBody)" stroke="#11130d" strokeWidth="3.5"/>
      <path d="M35 54c0-10 8-17 21-17s21 7 21 17v12c0 11-9 18-21 18s-21-7-21-18Z" fill="url(#scoutGlass)" stroke="#11130d" strokeWidth="3"/>
      <g className="scout-eyes" fill="#ecf47e"><ellipse cx="47" cy="58" rx="4.4" ry="5.5"/><ellipse cx="65" cy="58" rx="4.4" ry="5.5"/></g>
      <path className="scout-mouth" d="M49 71q7 5 14 0" fill="none" stroke="#ecf47e" strokeWidth="2.6" strokeLinecap="round"/>
      <path d="M17 59 9 65l9 9M94 59l9 6-9 7" fill="#d9e65c" stroke="#11130d" strokeWidth="3" strokeLinejoin="round"/>
      <path d="M43 95 39 104M69 95l4 9" stroke="#11130d" strokeWidth="4" strokeLinecap="round"/>
      <circle cx="56" cy="11" r="4" fill="#d9e65c" stroke="#11130d" strokeWidth="2"/>
      <path className="scout-spark" d="M94 18v10m-5-5h10" stroke="#11130d" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  </div>;
}

function CapabilityArt({ kind }: { kind: string }) {
  if (kind === "network") return <div className="cap-art cap-network" aria-label="Abstract connected intelligence visualization">
    <div className="network-ring ring-one"/><div className="network-ring ring-two"/><div className="network-ring ring-three"/>
    <div className="network-core"><Sparkles size={31}/><span>INTELLIGENCE</span></div>
    {[["n1","01"],["n2","02"],["n3","03"],["n4","04"],["n5","05"]].map(([c,n])=><i className={`network-node ${c}`} key={c}>{n}</i>)}
    <span className="art-tag art-tag-a">INPUT → CONTEXT</span><span className="art-tag art-tag-b">REASON → ACT</span>
  </div>;
  if (kind === "dashboard") return <div className="cap-art cap-dashboard" aria-label="Abstract product interface">
    <div className="dash-window"><div className="dash-title"><span><i/> <i/> <i/></span><b>FIELDNOTE / SYSTEM VIEW</b><small>LIVE PREVIEW</small></div><div className="dash-body"><aside><i/><i/><i/><i/><i/></aside><div className="dash-main"><div className="dash-heading"><strong>Overview</strong><span>Today ↗</span></div><div className="dash-metrics"><i/><i/><i/></div><div className="dash-chart"><b/><b/><b/><b/><b/><b/><b/><b/><b/><b/><b/><b/></div><div className="dash-rows"><i/><i/><i/></div></div></div></div><span className="art-tag art-tag-a">DESIGN / BUILD / ITERATE</span>
  </div>;
  return <div className="cap-art cap-motion" aria-label="Abstract motion and interaction diagram"><div className="motion-cross cross-a"/><div className="motion-cross cross-b"/><div className="motion-orbit"><div className="motion-core">AK</div><i/><b/><em/></div><span className="motion-label ml-a">01 / INPUT</span><span className="motion-label ml-b">02 / FEEDBACK</span><span className="motion-label ml-c">03 / FEEL</span></div>;
}

function ProjectArt({ project }: { project: Project }) {
  switch (project.visual) {
    case "chess": return <div className="project-art art-chess"><div className="chess-board-mini">{Array.from({length: 64},(_,i)=><i className={(Math.floor(i/8)+i%8)%2 ? "dark" : "light"} key={i}>{[10,19,28,37,46].includes(i) ? "♞" : ""}</i>)}</div><span className="art-stamp">KNIGHT<br/>FORGE</span><small>THE BOARD IS YOURS</small></div>;
    case "agent": return <div className="project-art art-agent"><div className="agent-flow"><i>OBSERVE</i><b>↘</b><i>DECIDE</i><b>↘</b><i>ACT</i></div><div className="agent-pulse"><span/><span/><span/></div><small>SIMULATION / DECISION LOOP</small></div>;
    case "chat": return <div className="project-art art-chat"><div className="chat-phone"><div className="phone-top"><span/> WHATSAPP / EXPORT</div><div className="chat-bubble left">Anyone got the latest notes?</div><div className="chat-bubble right">I shared the doc yesterday.</div><div className="chat-bubble left">Found it — thanks!</div><div className="chat-summary"><small>SUMMARY</small><b>3 messages · 2 topics</b><span>Notes shared · Follow-up resolved</span></div></div><small>CONVERSATION → SIGNAL</small></div>;
    case "vision": return <div className="project-art art-vision"><div className="vision-frame"><div className="vision-horizon"/><div className="vision-scan"/><i className="vision-box box-a"/><i className="vision-box box-b"/><span>OBJECT / 02</span></div><small>VISION SYSTEM / FIELD VIEW</small></div>;
    case "club": return <div className="project-art art-club"><div className="club-mark">♜</div><div className="club-type">PIPER<br/><em>CHESS CLUB</em></div><span>PLAY THE POSITION.</span><small>COMMUNITY / EVENTS / COMPETITION</small></div>;
    case "data": return <div className="project-art art-data"><div className="data-document"><small>LOCAL / SUMMARY.TXT</small><i/><i/><i/><i/><i className="short"/><div className="data-spark">✳</div></div><small>TEXT → LOCAL INSIGHT</small></div>;
    case "travel": return <div className="project-art art-travel"><div className="travel-sun"/><div className="travel-route"><i/><i/><i/><i/></div><div className="travel-label">INTENT<br/>TO<br/>ITINERARY</div><small>ROUTE / POSSIBILITY / PLAN</small></div>;
    default: return <div className="project-art art-terminal"><div className="terminal-window"><div><i/><i/><i/><b>NEWSTRACE / SOURCE LOG</b></div><p><span>01</span> fetch headline_01</p><p><span>02</span> trace original source</p><p><span>03</span> summarize context</p><p className="term-ok">✓ source attached</p></div><small>INFORMATION / TRACEABLE</small></div>;
  }
}

function CapabilityBlock() {
  const [active, setActive] = useState(0);
  const item = capabilities[active];
  return <section id="capabilities" className="capabilities section-dark">
    <div className="section-head section-wrap"><div><p className="eyebrow"><span>01</span> WHAT I BUILD</p><h2>Three ways<br/>to <em>make things.</em></h2></div><p className="section-intro-copy">Different problems need different tools. These are the three spaces where my curiosity usually turns into something tangible.</p></div>
    <div className="cap-layout section-wrap">
      <div className="cap-tabs" role="tablist" aria-label="Areas of work">
        {capabilities.map((c,i)=><button key={c.id} role="tab" aria-selected={active===i} className={active===i?"cap-tab active":"cap-tab"} onClick={()=>setActive(i)}><span>{c.number}</span><b>{c.label}</b><small>{c.sub}</small><ArrowUpRight size={17}/></button>)}
        <div className="cap-tab-note">SELECT A DISCIPLINE <ArrowRight size={13}/></div>
      </div>
      <article className="cap-content" role="tabpanel" key={item.id}>
        <div className="cap-content-top"><span>{item.micro}</span><span>0{active+1} / 03</span></div>
        <div className="cap-content-main"><div className="cap-copy"><h3>{item.title}</h3><p>{item.body}</p><ul>{item.bullets.map(b=><li key={b}><i/>{b}</li>)}</ul></div><CapabilityArt kind={item.visual}/></div>
        <div className="cap-content-foot"><span>AREAS OF INTEREST IN PRACTICE</span><div className="cap-pagination">{capabilities.map((c,i)=><button key={c.id} className={i===active?"active":""} onClick={()=>setActive(i)} aria-label={`Show ${c.label}`}/>)}</div></div>
      </article>
    </div>
  </section>;
}

function AssistantWidget({ onStartTour, soundOn, onToggleSound }: { onStartTour: () => void; soundOn: boolean; onToggleSound: () => void }) {
  const [open,setOpen] = useState(false);
  const [welcome,setWelcome] = useState(false);
  const [messages,setMessages] = useState<AssistantMessage[]>([{role:"assistant",content:"Hey, I'm Scout — Areeb's tiny guide. I can show you around, point out the interesting builds, or answer a few questions about the work. Where should we start?"}]);
  const [value,setValue] = useState("");
  const [busy,setBusy] = useState(false);
  const [mood,setMood] = useState<"idle"|"hello"|"thinking"|"speaking">("idle");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(()=>{
    try {
      const seen = sessionStorage.getItem("scout-welcomed");
      if (!seen) {
        const t = window.setTimeout(()=>setWelcome(true),1350);
        return ()=>window.clearTimeout(t);
      }
    } catch { setWelcome(true); }
  },[]);

  useEffect(()=>{ if(open) window.setTimeout(()=>inputRef.current?.focus(),120); },[open]);
  useEffect(()=>()=>{ if(typeof window!=="undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel(); },[]);

  const speak = (text:string) => {
    if(!soundOn || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.02; utterance.pitch = 1.06;
    window.speechSynthesis.speak(utterance);
  };

  const localAnswer = (raw:string) => {
    const q=raw.toLowerCase();
    if(/project|work|build|portfolio|show me/.test(q)) return "Start with the Project Lab. KnightForge is the interactive chess build, Cambridge Battlecode is the competitive-agent track, and the other projects cover summarisation, computer vision, community and AI product ideas. Open any project card for its repository and known demo.";
    if(/battlecode|bot|chess|knightforge/.test(q)) return "There are two chess-shaped threads here: KnightForge, which has a live playable demo, and Cambridge Battlecode, where Areeb has worked on autonomous strategy, match tooling and replay analysis. I won't invent a ranking or Elo result. Want me to take you to the lab?";
    if(/skill|stack|technology|tech|language/.test(q)) return "The toolbox includes Python, C++, TypeScript and JavaScript, React/Next.js, FastAPI/Flask, AI and ML APIs, computer vision, algorithms, data science and automation. The toolkit strip is draggable on desktop.";
    if(/about|study|college|jamia|education|president|club/.test(q)) return "Areeb is a second-year B.Tech Computer Science and Data Science student at Jamia Millia Islamia, and President of Piper Chess Club. Chess, boxing, athletics, reading and oratory are part of his wider interests.";
    if(/contact|email|hire|collaborat|connect/.test(q)) return "The most reliable public route is GitHub: github.com/Areeb-coder. An email CTA appears if Areeb adds a public address to the project configuration.";
    if(/tour|walk|guide|where|start/.test(q)) return "I can lead a short guided tour through the page: what Areeb builds, the project lab, his process, toolbox, background and contact. Press 'Start the tour' below and I'll take you there.";
    if(/ai|assistant|scout/.test(q)) return "I'm Scout, a page-aware guide. I can navigate the sections and answer from the portfolio's verified notes. Add an OpenRouter key to .env.local to enable open-ended model replies; without one, I use the local portfolio guide.";
    return "I can help with Areeb's projects, engineering interests, education, chess work and how to get in touch. Try asking 'Which project should I explore first?' or start the guided tour.";
  };

  const send = async (text:string) => {
    const clean=text.trim(); if(!clean || busy) return;
    const next=[...messages,{role:"user" as const,content:clean}];
    setMessages(next); setValue(""); setBusy(true); setMood("thinking");
    let answer="";
    try {
      const res=await fetch("/api/assistant",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:next})});
      if(res.ok){const data=await res.json(); if(typeof data.answer==="string") answer=data.answer;}
    } catch { /* The curated local guide is the graceful offline fallback. */ }
    if(!answer) answer=localAnswer(clean);
    setMessages(v=>[...v,{role:"assistant",content:answer}]); setBusy(false); setMood("speaking"); speak(answer);
    window.setTimeout(()=>setMood("idle"),1700);
  };

  const dismissWelcome=()=>{setWelcome(false);try{sessionStorage.setItem("scout-welcomed","1");}catch{/* no-op */}};
  const toggleOpen=()=>{setOpen(v=>!v);dismissWelcome();setMood("hello");window.setTimeout(()=>setMood("idle"),850);};

  const onSubmit=(e:FormEvent)=>{e.preventDefault();void send(value);};
  const onInputKey=(e:ReactKeyboardEvent<HTMLInputElement>)=>{if(e.key==="Escape")setOpen(false);};

  return <>
    {welcome && !open && <div className="scout-welcome" role="status"><span className="welcome-spark">✳</span><div><b>Need a guide?</b><small>I'll show you around.</small></div><button onClick={toggleOpen}>MEET SCOUT <ArrowUpRight size={12}/></button><button className="welcome-close" onClick={dismissWelcome} aria-label="Dismiss welcome"><X size={13}/></button></div>}
    {open && <section className="scout-panel" aria-label="Scout portfolio assistant">
      <header className="scout-panel-head"><div className="scout-head-avatar"><ScoutMark mood={mood} compact/></div><div className="scout-head-copy"><b>Scout <span>· SITE GUIDE</span></b><small><i/> {busy?"Thinking through it":"Here, if you need me"}</small></div><button className={`voice-toggle ${soundOn?"on":""}`} onClick={onToggleSound} title={soundOn?"Turn voice off":"Read replies aloud"}>{soundOn?<Volume2 size={15}/>:<VolumeX size={15}/>}</button><button className="scout-close" onClick={()=>setOpen(false)} aria-label="Close assistant"><X size={17}/></button></header>
      <div className="scout-intro"><span>YOUR PORTFOLIO COMPANION</span><h3>A little context.<br/><em>A better first look.</em></h3><p>Ask about the work, or let me take you through the site.</p><button onClick={()=>{setOpen(false);onStartTour();}}><Play size={12} fill="currentColor"/> START THE 45-SECOND TOUR <ArrowRight size={13}/></button></div>
      <div className="scout-messages" aria-live="polite">{messages.slice(-5).map((m,i)=><div className={`scout-message ${m.role}`} key={`${i}-${m.content.slice(0,16)}`}><span>{m.role==="assistant"?"SCOUT":"YOU"}</span><p>{m.content}</p></div>)}{busy&&<div className="scout-thinking"><i/><i/><i/> Scout is thinking</div>}</div>
      <div className="scout-suggestions"><button onClick={()=>void send("Which projects should I explore first?")}>Best projects <ArrowUpRight size={11}/></button><button onClick={()=>void send("Tell me about Areeb's background")}>About Areeb <ArrowUpRight size={11}/></button><button onClick={()=>void send("What technologies does he work with?")}>Tech stack <ArrowUpRight size={11}/></button></div>
      <form className="scout-composer" onSubmit={onSubmit}><input ref={inputRef} value={value} onChange={e=>setValue(e.target.value)} onKeyDown={onInputKey} placeholder="Ask Scout something…" aria-label="Ask Scout something"/><button disabled={!value.trim()||busy} aria-label="Send message"><Send size={15}/></button></form>
      <div className="scout-panel-foot">LOCAL GUIDE · OPENROUTER OPTIONAL · NO TRACKING</div>
    </section>}
    <button className={`scout-launcher ${open?"is-open":""}`} onClick={toggleOpen} aria-label={open?"Close Scout assistant":"Open Scout assistant"}><span className="scout-launcher-glow"/><ScoutMark mood={mood}/>{open?<X className="launcher-x" size={15}/>:<span className="launcher-label">ASK SCOUT</span>}</button>
  </>;
}

function ToolkitStrip() {
  const [dragged,setDragged]=useState("");
  return <section className="toolkit-section" id="toolkit">
    <div className="toolkit-head section-wrap"><div><p className="eyebrow"><span>04</span> THE TOOLBOX</p><h2>Tools I <em>reach for.</em></h2></div><p>Drag a tag around on desktop. These are tools and areas I've worked with or explored—not a scoreboard.</p></div>
    <div className="toolkit-rail" aria-label="Draggable technology tags">{toolkit.map((tag,i)=><button key={tag} draggable onDragStart={e=>{e.dataTransfer.setData("text/plain",tag);setDragged(tag);}} onDragEnd={()=>setDragged("")} className={`tool-chip ${dragged===tag?"dragged":""}`} style={{"--chip-i":i} as CSSProperties}>{tag}<span>✳</span></button>)}</div>
    <div className="toolkit-bottom section-wrap"><span>MOVE THE TOOLS AROUND <ArrowRight size={12}/></span><span>18 ITEMS / NO FAKE PROFICIENCY SCORES</span></div>
  </section>;
}

function KnightGame({ onClose }: { onClose:()=>void }) {
  const path=[[0,0],[1,2],[0,4],[2,3],[4,4],[3,2],[4,0],[2,1],[0,2]];
  const [step,setStep]=useState(0);
  const [wrong,setWrong]=useState(false);
  const done=step===path.length-1;
  const clickCell=(r:number,c:number)=>{
    if(done)return;
    const [nr,nc]=path[step+1];
    if(nr===r&&nc===c){setStep(v=>v+1);setWrong(false);} else {setWrong(true);window.setTimeout(()=>setWrong(false),500);}
  };
  return <div className="game-backdrop" role="presentation" onClick={onClose}><div className="game-modal" role="dialog" aria-modal="true" aria-labelledby="game-title" onClick={e=>e.stopPropagation()}>
    <div className="game-head"><span>SCOUT'S SIDE QUEST / 001</span><button onClick={onClose} aria-label="Close game"><X size={18}/></button></div>
    <div className="game-copy"><p className="eyebrow">A SMALL CHESS BREAK</p><h2 id="game-title">The knight's<br/><em>little route.</em></h2><p>Move the knight through the marked route. Every move is a legal knight move. Find the next square and finish the eight-step path.</p><div className="game-progress"><span>{done?"ROUTE COMPLETE":`MOVE ${step} / 8`}</span><div>{path.slice(0,-1).map((_,i)=><i className={i<step?"done":""} key={i}/>)}</div></div></div>
    <div className={`mini-board ${wrong?"wrong-move":""}`}>{Array.from({length:25},(_,i)=>{const r=Math.floor(i/5),c=i%5;const onRoute=path.slice(0,step+1).some(([pr,pc])=>pr===r&&pc===c);const current=path[step][0]===r&&path[step][1]===c;return <button key={i} className={`${(r+c)%2?"dark":"light"} ${onRoute?"visited":""} ${current?"current":""}`} onClick={()=>clickCell(r,c)} aria-label={`Row ${r+1}, column ${c+1}`}>{current?"♞":onRoute?<span>{path.findIndex(([pr,pc])=>pr===r&&pc===c)+1}</span>:""}</button>;})}</div>
    <div className="game-foot"><span>{done?"NICE ROUTE. THAT'S A CLEAN FINISH.":"TIP: A knight moves in an L. No diagonal shortcuts."}</span><button onClick={()=>setStep(0)}>RESET <ArrowRight size={13}/></button></div>
  </div></div>;
}

export default function PortfolioExperience() {
  const [menuOpen,setMenuOpen]=useState(false);
  const [activeSection,setActiveSection]=useState("top");
  const [selectedProject,setSelectedProject]=useState<Project|null>(null);
  const [openFaq,setOpenFaq]=useState<number>(-1);
  const [showGame,setShowGame]=useState(false);
  const [tourIndex,setTourIndex]=useState(-1);
  const [tourBubble,setTourBubble]=useState(false);
  const [soundOn,setSoundOn]=useState(false);
  const [emailCopied,setEmailCopied]=useState(false);
  const contactEmail=process.env.NEXT_PUBLIC_CONTACT_EMAIL||"";
  const projectRef=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    const sections=["top","capabilities","lab","process","toolkit","about","contact"];
    const nodes=sections.map(id=>document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer=new IntersectionObserver(entries=>{
      const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
      if(visible)setActiveSection(visible.target.id);
    },{rootMargin:"-30% 0px -55% 0px",threshold:[0,.15,.35,.55]});
    nodes.forEach(n=>observer.observe(n));
    return ()=>observer.disconnect();
  },[]);

  useEffect(()=>{
    const nodes=document.querySelectorAll<HTMLElement>(".reveal");
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){nodes.forEach(n=>n.classList.add("visible"));return;}
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target);}}),{threshold:.12,rootMargin:"0px 0px -5% 0px"});
    nodes.forEach(n=>observer.observe(n)); return ()=>observer.disconnect();
  },[]);

  useEffect(()=>{
    const onKey=(e:KeyboardEvent)=>{
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();document.getElementById("command-overlay")?.classList.toggle("show");}
      if(e.key==="Escape"){setMenuOpen(false);setSelectedProject(null);setShowGame(false);setTourBubble(false);document.getElementById("command-overlay")?.classList.remove("show");}
    };
    window.addEventListener("keydown",onKey);return ()=>window.removeEventListener("keydown",onKey);
  },[]);

  const startTour=()=>{setTourIndex(0);setTourBubble(true);scrollToId(tourSteps[0].id);};
  const nextTour=()=>{
    const next=tourIndex+1;
    if(next>=tourSteps.length){setTourIndex(-1);setTourBubble(false);return;}
    setTourIndex(next);setTourBubble(true);scrollToId(tourSteps[next].id);
  };
  const endTour=()=>{setTourIndex(-1);setTourBubble(false);};
  const copyEmail=async()=>{if(!contactEmail)return;try{await navigator.clipboard.writeText(contactEmail);setEmailCopied(true);window.setTimeout(()=>setEmailCopied(false),1600);}catch{/* clipboard unavailable */}};

  return <main className="site-root">
    <header className="topbar"><a className="wordmark" href="#top" aria-label="Areeb Khalid, home">areeb<span>✳</span></a><nav className={menuOpen?"main-nav open":"main-nav"} aria-label="Main navigation"><a className={activeSection==="lab"?"current":""} href="#lab" onClick={()=>setMenuOpen(false)}>Work</a><a href="#capabilities" onClick={()=>setMenuOpen(false)}>What I build</a><a href="#about" onClick={()=>setMenuOpen(false)}>About</a><a href="#faq" onClick={()=>setMenuOpen(false)}>FAQ</a><a className="nav-contact" href="#contact" onClick={()=>setMenuOpen(false)}>Say hello <ArrowUpRight size={14}/></a></nav><div className="topbar-tools"><button className="sound-control" onClick={()=>setSoundOn(v=>!v)} title={soundOn?"Turn sound off":"Turn sound on for the guide"}>{soundOn?<Volume2 size={13}/>:<VolumeX size={13}/>} SOUND: {soundOn?"ON":"OFF"}</button><button id="command-trigger" className="command-trigger" aria-label="Open quick navigation" onClick={()=>{const el=document.getElementById("command-overlay");el?.classList.toggle("show");}}><Command size={14}/><span>K</span></button><button className="mobile-menu" onClick={()=>setMenuOpen(v=>!v)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button></div></header>

    <div className="command-overlay" id="command-overlay" onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.classList.remove("show");}}><div className="command-box"><div className="command-box-head"><span><Command size={15}/> JUMP TO</span><button onClick={()=>document.getElementById("command-overlay")?.classList.remove("show")}><X size={15}/></button></div>{tourSteps.map((s,i)=><button key={s.id} onClick={()=>{scrollToId(s.id);document.getElementById("command-overlay")?.classList.remove("show");}}><span>0{i+1}</span>{s.title}<ArrowUpRight size={13}/></button>)}</div></div>

    <section className="hero" id="top">
      <div className="hero-noise"/>
      <div className="hero-meta"><span>SOFTWARE ENGINEERING <i>✳</i> AI / ML <i>✳</i> CREATIVE TECHNOLOGY</span><span>NEW DELHI, INDIA · OPEN TO IDEAS</span></div>
      <div className="hero-content"><div className="hero-left"><p className="hero-eyebrow"><i/> A SECOND-YEAR CS & DATA SCIENCE BUILDER</p><h1>I build<br/>things that<br/><span className="hero-word">think<span className="scribble"/></span><span className="hero-dot">.</span></h1><div className="hero-under"><a href="#lab" className="hero-cta">EXPLORE THE WORK <ArrowDownRight size={17}/></a><p>Code with a point of view.<br/>Systems with a reason to exist.</p></div></div>
        <div className="hero-right"><div className="hero-orbit-wrap"><div className="hero-orbit orbit-1"/><div className="hero-orbit orbit-2"/><div className="hero-orbit orbit-3"/><div className="hero-compass"><div className="compass-cross"/><div className="compass-core"><span>AK</span><small>BUILD / THINK / REPEAT</small></div><i className="compass-dot dot-1"/><i className="compass-dot dot-2"/><i className="compass-dot dot-3"/></div><div className="orbit-label label-top">01 / INTELLIGENCE</div><div className="orbit-label label-right">02 / SYSTEMS</div><div className="orbit-label label-bottom">03 / EXPERIENCE</div></div><div className="hero-terminal"><div className="terminal-head"><span><i/><i/><i/></span><b>AREEB / STATUS</b><small>SESSION LIVE</small></div><div className="terminal-body"><p><span>$</span> whoami</p><b>areeb-khalid</b><p><span>$</span> current_focus</p><b>build · test · improve<span className="cursor-blink">_</span></b><div className="terminal-footer"><i/> OPEN TO INTERESTING PROBLEMS <span>↗</span></div></div></div></div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span><span>01 — 07 <i>✳</i> PERSONAL PORTFOLIO / 2026</span></div>
    </section>

    <div className="ticker" aria-label="Areas of interest"><div className="ticker-track">{Array.from({length:2}).map((_,i)=><span key={i}>ARTIFICIAL INTELLIGENCE <b>✳</b> AUTONOMOUS AGENTS <b>✳</b> FULL-STACK ENGINEERING <b>✳</b> ALGORITHMS & CHESS <b>✳</b> CREATIVE DEVELOPMENT <b>✳</b> DATA SCIENCE <b>✳</b></span>)}</div></div>

    <CapabilityBlock/>

    <section className="crew-section" id="crew"><div className="section-wrap crew-heading"><div><p className="eyebrow"><span>02</span> THE WORKING SET</p><h2>Meet the<br/><em>lab crew.</em></h2></div><p>Not fictional employees. A cast of real projects, each with its own job to do. Open a pass to see what it is and where the source lives.</p></div>
      <div className="crew-grid section-wrap">
        {[
          {code:"KNIGHT-01",label:"Interactive systems",name:"KnightForge",text:"A place to test ideas against the board.",icon:"♞",tone:"lime",target:"knightforge"},
          {code:"SAGE-02",label:"Autonomous strategy",name:"Battlecode",text:"Agents, decisions and iteration under pressure.",icon:"⌘",tone:"blue",target:"battlecode"},
          {code:"ECHO-03",label:"Language tools",name:"Summarizer",text:"Finding the signal in long conversations.",icon:"≋",tone:"peach",target:"whatsapp"},
          {code:"VISTA-04",label:"Computer vision",name:"Drone Vision",text:"Exploring how machines interpret a view.",icon:"⌖",tone:"violet",target:"dronevision"}
        ].map((agent,i)=><button className={`crew-card crew-${agent.tone} reveal`} key={agent.code} onClick={()=>setSelectedProject(projects.find(p=>p.id===agent.target)||null)}><div className="crew-card-head"><span>AK LAB / {agent.code}</span><ArrowUpRight size={16}/></div><div className="crew-figure"><div className="crew-halo"/><div className="crew-avatar">{agent.icon}</div><span className="crew-orbit-dot"/></div><div className="crew-card-body"><span>{agent.label}</span><h3>{agent.name}</h3><p>{agent.text}</p></div><div className="crew-card-bottom"><span>VIEW PROJECT FILE</span><ChevronRight size={15}/></div></button>)}
      </div>
      <div className="crew-foot section-wrap"><span>THE REST OF THE WORKBENCH IS JUST BELOW</span><a href="#lab">OPEN PROJECT INDEX <ArrowDownRight size={13}/></a></div>
    </section>

    <section className="process-section section-dark" id="process"><div className="section-head section-wrap"><div><p className="eyebrow"><span>03</span> THE METHOD</p><h2>Less theatre.<br/><em>More building.</em></h2></div><p className="section-intro-copy">A simple loop for making software useful. The process adapts to the problem; the habit of testing assumptions stays.</p></div>
      <div className="process-grid section-wrap">{[
        {n:"01",name:"Find the real problem",sub:"DEFINE",text:"Get specific about the goal, constraints and what a useful outcome should look like before reaching for a tool.",symbol:"⌕",foot:"CLARITY OVER NOISE"},
        {n:"02",name:"Connect the pieces",sub:"DESIGN",text:"Choose the right abstractions, connect the components and keep the architecture understandable.",symbol:"⌘",foot:"SYSTEMS OVER PATCHES"},
        {n:"03",name:"Test what matters",sub:"ITERATE",text:"Inspect behaviour, challenge assumptions and refine the result based on evidence—not vanity metrics.",symbol:"↗",foot:"PROGRESS OVER THEATRE"}
      ].map((p,i)=><article className={`process-card reveal process-${i+1}`} key={p.n}><div className="process-card-top"><span>{p.n} <i>· {p.sub}</i></span><span className="process-symbol">{p.symbol}</span></div><h3>{p.name}</h3><p>{p.text}</p><div className="process-card-foot"><span>{p.foot}</span><ArrowUpRight size={14}/></div></article>)}</div>
      <p className="process-bottom section-wrap">THINK CLEARLY <i>✳</i> BUILD DELIBERATELY <i>✳</i> LEARN CONSTANTLY</p>
    </section>

    <section className="lab-section" id="lab"><div className="section-wrap lab-top"><div><p className="eyebrow"><span>04</span> SELECTED WORK / OPEN FILES</p><h2>Things I've<br/><em>put in motion.</em></h2></div><div className="lab-intro"><span>THE PROJECT INDEX <b>08 FILES</b></span><p>A selection of products, experiments and engineering work. Every card links to its source; demos are shown only where available.</p><a href={`${github}?tab=repositories`} target="_blank" rel="noreferrer">ALL PUBLIC REPOSITORIES <ArrowUpRight size={14}/></a></div></div>
      <div className="project-grid section-wrap" ref={projectRef}>{projects.map((p,i)=><article className={`project-card project-${i+1} reveal`} key={p.id}><button className="project-open" onClick={()=>setSelectedProject(p)} aria-label={`Open ${p.name} project detail`}><ProjectArt project={p}/><div className="project-info"><div className="project-meta"><span>{p.category}</span><span>FILE {p.number}</span></div><h3>{p.name}<MoveUpRight size={20}/></h3><p>{p.description}</p><div className="project-stack">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-bottom"><span><i/> {p.status}</span><span>OPEN FILE <ArrowUpRight size={12}/></span></div></div></button></article>)}</div>
    </section>

    <section className="numbers-section"><div className="numbers-wrap section-wrap"><div className="numbers-title"><span>( A QUICK READ )</span><h2>Small signals.<br/><em>Real work.</em></h2></div><div className="number-stat"><strong>02</strong><span>YEAR OF B.TECH</span><small>Computer Science & Data Science</small></div><div className="number-stat"><strong>08</strong><span>PROJECT FILES</span><small>Selected public repositories</small></div><div className="number-stat"><strong>03</strong><span>CORE DIRECTIONS</span><small>Intelligence · Products · Experiences</small></div><div className="number-stat"><strong>01</strong><span>CHESS CLUB</span><small>President · Piper Chess Club</small></div></div></section>

    <ToolkitStrip/>

    <section className="about-section" id="about"><div className="section-wrap about-grid"><div className="about-left"><p className="eyebrow"><span>05</span> THE PERSON BEHIND THE BUILDS</p><div className="about-monogram"><span>AK</span><i>✳</i><small>CS × DS<br/>JMI / INDIA</small></div><div className="about-coordinate">28°33′N<br/>77°17′E</div></div><div className="about-right"><p className="about-kicker">ENGINEER BY STUDY. BUILDER BY INSTINCT.</p><h2>Curious about<br/>what's <em>possible.</em></h2><p>I'm Areeb Khalid, a second-year B.Tech student in Computer Science and Data Science at Jamia Millia Islamia. I spend my time exploring AI, algorithms, software products and the details that make an interface feel considered.</p><p>Chess is a recurring thread in how I think: pattern recognition, patience, trade-offs and learning from every position. I also serve as President of the Piper Chess Club, where technology and community meet.</p><div className="about-facts"><div><span>STUDYING</span><b>B.Tech · CS & Data Science</b><small>Jamia Millia Islamia</small></div><div><span>LEADING</span><b>Piper Chess Club</b><small>President · student community</small></div><div><span>EXPLORING</span><b>AI × Systems × Design</b><small>Learning by building</small></div></div><ArrowLink href={github} external>EXPLORE MY GITHUB</ArrowLink></div></div></section>

    <section className="faq-section section-dark" id="faq"><div className="section-wrap faq-layout"><div className="faq-heading"><p className="eyebrow"><span>06</span> GOOD QUESTIONS</p><h2>Curiosity<br/><em>welcomed.</em></h2><p>Something not covered? Scout can help you navigate or point you to the source.</p><button onClick={()=>document.querySelector<HTMLButtonElement>(".scout-launcher")?.click()}><MessageCircle size={14}/> ASK SCOUT</button></div><div className="faq-list">{faqs.map((f,i)=><article className={`faq-item ${openFaq===i?"open":""}`} key={f.q}><button onClick={()=>setOpenFaq(openFaq===i?-1:i)} aria-expanded={openFaq===i}><span><small>0{i+1}</small>{f.q}</span>{openFaq===i?<Minus size={17}/>:<Plus size={17}/>}</button>{openFaq===i&&<p>{f.a}</p>}</article>)}</div></div></section>

    <section className="contact-section" id="contact"><div className="contact-wrap section-wrap"><div className="contact-meta"><span><i/> OPEN TO INTERESTING CONVERSATIONS</span><span>END OF PAGE / START OF SOMETHING</span></div><div className="contact-main"><p className="eyebrow"><span>07</span> YOUR MOVE</p><h2>Let's make<br/><em>something matter.</em></h2><div className="contact-stamp"><span>✳</span><small>START<br/>SOMETHING</small><ArrowUpRight size={17}/></div></div><div className="contact-bottom"><p>Have an interesting problem, a project to build, or a conversation worth having? I'd like to hear about it.</p><div className="contact-links">{contactEmail?<><a href={`mailto:${contactEmail}`}><Mail size={15}/>{contactEmail}<ArrowUpRight size={13}/></a><button onClick={copyEmail}>{emailCopied?<Check size={14}/>:<Code2 size={14}/>} {emailCopied?"COPIED":"COPY EMAIL"}</button></>:<a href={github} target="_blank" rel="noreferrer"><Github size={15}/>GITHUB / AREEB-CODER<ArrowUpRight size={13}/></a>}<a href={`${github}?tab=repositories`} target="_blank" rel="noreferrer"><Code2 size={15}/>PUBLIC REPOSITORIES<ArrowUpRight size={13}/></a></div></div></div></section>

    <footer className="footer"><a href="#top" className="footer-mark">a<span>✳</span></a><span>BUILT WITH INTENT · © 2026 AREEB KHALID</span><a href="#top">BACK TO TOP ↑</a></footer>

    <div className="edge-tools"><button onClick={()=>setShowGame(true)}><span>✳</span> PLAY A MOVE</button><button onClick={()=>{setSoundOn(v=>!v);if(soundOn&&"speechSynthesis" in window)window.speechSynthesis.cancel();}}>{soundOn?<Volume2 size={12}/>:<VolumeX size={12}/>} SOUND: {soundOn?"ON":"OFF"}</button></div>

    <AssistantWidget onStartTour={startTour} soundOn={soundOn} onToggleSound={()=>{setSoundOn(v=>!v);if(soundOn&&"speechSynthesis" in window)window.speechSynthesis.cancel();}}/>
    {tourIndex>=0&&tourBubble&&<div className="tour-card" role="status"><div className="tour-card-top"><span>SCOUT'S WALKTHROUGH / 0{tourIndex+1}</span><button onClick={endTour} aria-label="End tour"><X size={14}/></button></div><b>{tourSteps[tourIndex].title}</b><p>{tourSteps[tourIndex].message}</p><div className="tour-card-actions"><button onClick={endTour}>SKIP TOUR</button><button id="tour-control" onClick={nextTour}>{tourSteps[tourIndex].action.toUpperCase()} <ArrowRight size={13}/></button></div></div>}

    {selectedProject&&<div className="project-modal-backdrop" role="presentation" onClick={()=>setSelectedProject(null)}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" onClick={e=>e.stopPropagation()}><div className="project-modal-top"><span>AK LAB / PROJECT FILE {selectedProject.number}</span><button onClick={()=>setSelectedProject(null)} aria-label="Close project"><X size={18}/></button></div><ProjectArt project={selectedProject}/><div className="project-modal-body"><span className="eyebrow">{selectedProject.eyebrow}</span><h2 id="project-modal-title">{selectedProject.name}</h2><p>{selectedProject.description}</p><p>{selectedProject.deeper}</p><div className="project-modal-facts"><div><span>ROLE</span><b>{selectedProject.role}</b></div><div><span>STACK / AREAS</span><b>{selectedProject.stack.join(" · ")}</b></div><div><span>STATUS</span><b>{selectedProject.status}</b></div></div><div className="project-modal-links"><ArrowLink href={selectedProject.repo} external>OPEN SOURCE REPOSITORY</ArrowLink>{selectedProject.demo&&<ArrowLink href={selectedProject.demo} external>OPEN LIVE DEMO</ArrowLink>}</div></div></section></div>}
    {showGame&&<KnightGame onClose={()=>setShowGame(false)}/>}
  </main>;
}
