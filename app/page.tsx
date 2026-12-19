"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Code2, Command, Cpu, Github, Globe2, Instagram, Layers3, Linkedin, Menu, MoveUpRight, Sparkles, X, Zap } from "lucide-react";

const projects = [
  { number: "01", name: "Savio Secondary School", type: "Digital experience · Education", description: "A modern school platform designed to bring its story, learning community, and information together in one accessible experience.", tags: ["Next.js", "TypeScript", "Sanity"], href: "https://savio-secondary-school.vercel.app", tone: "project-violet", mark: "S" },
  { number: "02", name: "Consistency", type: "Design engineering · AI workflows", description: "A reusable experience standard for building digital products with a consistent level of craft, usability, accessibility, and performance.", tags: ["Design systems", "AI", "Accessibility"], href: "https://github.com/grok369-cyber/Consistency-", tone: "project-blue", mark: "C" },
  { number: "03", name: "Experiments & prototypes", type: "Research · Exploration", description: "A growing collection of explorations across emerging technology, interface design, automation, and new ways to turn ideas into useful tools.", tags: ["Prototyping", "AI", "Creative tech"], href: "https://github.com/grok369-cyber", tone: "project-orange", mark: "↗" },
];

const capabilities = [
  { icon: Code2, index: "01", title: "Build digital products", text: "From first sketch to shipped experience — thoughtful interfaces, practical engineering, and the details that make products feel complete." },
  { icon: Cpu, index: "02", title: "Explore emerging tech", text: "Experimenting with AI, automation, and new technologies to understand what is possible and where real value can be created." },
  { icon: Layers3, index: "03", title: "Shape ideas & brands", text: "Connecting design, storytelling, and strategy to give ideas a clear identity and a compelling place in the world." },
];

const socials = [
  { label: "GitHub", href: "https://github.com/grok369-cyber", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/", icon: Instagram },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = ["home", "about", "work", "contact"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.2, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Grok home"><span className="wordmark-symbol">G.</span><span>GROK<span className="wordmark-period">/</span></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          {[["home", "Home"], ["about", "About"], ["work", "Selected work"], ["contact", "Contact"]].map(([id, label]) => <a key={id} className={active === id ? "nav-link active" : "nav-link"} href={`#${id}`} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="mailto:hello@grok.dev" onClick={closeMenu}>Let’s talk <ArrowUpRight size={14} /></a>
        </nav>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-topline"><span><i className="status-dot" /> AVAILABLE FOR SELECT COLLABORATIONS</span><span className="topline-right">INDEPENDENT THINKER · DIGITAL BUILDER</span></div>
        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> TECHNOLOGY <b>×</b> CREATIVITY <b>×</b> ENTREPRENEURSHIP</p>
            <h1>Ideas into<br /><span className="gradient-text">innovation.</span></h1>
            <p className="hero-subtitle">I’m <strong>Grok</strong> — a curious mind building at the intersection of technology, creativity, and entrepreneurship.</p>
            <p className="hero-description">I turn ambitious ideas into thoughtful digital experiences, explore what emerging technology makes possible, and keep building toward what’s next.</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <MoveUpRight size={16} /></a><a className="text-link" href="#about">A little about me <ArrowDown size={15} /></a></div>
          </div>
          <div className="hero-art" aria-label="Abstract digital artwork representing creative technology">
            <div className="art-orbit orbit-a" /><div className="art-orbit orbit-b" /><div className="art-orbit orbit-c" />
            <div className="art-core"><div className="core-inner"><span>G</span><small>THINK / MAKE / REPEAT</small></div></div>
            <div className="art-label label-top"><Sparkles size={13} /> IDEAS, IN MOTION</div>
            <div className="art-label label-bottom"><span className="label-pulse" /> ALWAYS EXPLORING</div>
            <div className="art-coordinate">00° 00′ / OPEN POSSIBILITY</div>
          </div>
        </div>
        <div className="hero-footer"><span>SCROLL TO EXPLORE</span><div className="scroll-line" /><span className="hero-footer-note">BUILD WITH INTENTION.</span></div>
      </section>

      <section className="intro-strip"><div className="section-shell strip-inner"><span className="strip-label">THE POINT OF VIEW</span><p>Technology is the medium.<br /><em>Creating meaningful things is the point.</em></p><span className="strip-mark">✳</span></div></section>

      <section className="section-shell about-section" id="about">
        <div className="section-heading"><span className="section-index">01 / THE PERSON</span><span className="section-kicker">A mind in progress</span></div>
        <div className="about-grid">
          <div><h2>Curiosity is<br />my <span className="gradient-text">starting point.</span></h2></div>
          <div className="about-copy"><p className="large-copy">I’m interested in the space where <strong>technology meets possibility.</strong></p><p>I enjoy understanding how things work, challenging the obvious approach, and making useful things from ideas. My work moves between software, design, experimentation, and the business thinking that helps good ideas find their place.</p><p>I believe the best work comes from staying curious, caring about the details, and being willing to build, test, learn, and improve.</p><div className="about-signoff"><span className="signoff-line" /> <span>ALWAYS LEARNING. ALWAYS BUILDING.</span></div></div>
        </div>
        <div className="principles"><div className="principle"><span>01</span><strong>Think clearly</strong><small>Understand the problem before reaching for a solution.</small></div><div className="principle"><span>02</span><strong>Make boldly</strong><small>Give good ideas the courage and craft to become real.</small></div><div className="principle"><span>03</span><strong>Stay curious</strong><small>Keep exploring. The next insight can come from anywhere.</small></div></div>
      </section>

      <section className="capabilities-section"><div className="section-shell"><div className="section-heading"><span className="section-index">02 / THE PRACTICE</span><span className="section-kicker">What I’m about</span></div><div className="capabilities-intro"><h2>Different disciplines.<br /><span className="muted-heading">One curious mind.</span></h2><p>I like connecting dots across disciplines — because the most interesting solutions rarely live inside just one.</p></div><div className="capability-list">{capabilities.map(({icon: Icon,index,title,text})=><article className="capability" key={index}><div className="capability-icon"><Icon size={21} strokeWidth={1.5}/></div><span className="capability-index">{index}</span><div className="capability-body"><h3>{title}</h3><p>{text}</p></div><ArrowUpRight className="capability-arrow" size={20}/></article>)}</div></div></section>

      <section className="section-shell work-section" id="work"><div className="section-heading"><span className="section-index">03 / SELECTED WORK</span><span className="section-kicker">Ideas made tangible</span></div><div className="work-heading"><h2>A few things<br /><span className="gradient-text">taking shape.</span></h2><p>A selection of projects, systems, and explorations. The work is always evolving — this is a snapshot, not the finish line.</p></div><div className="project-grid">{projects.map((project)=><a className="project-card" href={project.href} target="_blank" rel="noreferrer" key={project.number}><div className={`project-visual ${project.tone}`}><span className="project-number">{project.number} / FEATURED</span><div className="project-graphic"><span>{project.mark}</span><i /><b /></div><span className="project-open"><ArrowUpRight size={18}/></span></div><div className="project-meta"><span>{project.type}</span><span>↗</span></div><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div></a>)}</div><div className="work-bottom"><span>MORE EXPERIMENTS ARE ALWAYS IN PROGRESS</span><a href="https://github.com/grok369-cyber" target="_blank" rel="noreferrer">Find me on GitHub <ArrowUpRight size={15}/></a></div></section>

      <section className="manifesto-section"><div className="section-shell manifesto-inner"><span className="section-index">A WORKING MANIFESTO</span><p>Don’t just follow the future.<br /><span className="manifesto-accent">Get curious. Build something.</span></p><div className="manifesto-foot"><span><Zap size={14}/> IDEAS INTO INNOVATION. TECHNOLOGY INTO IMPACT.</span><span>— GROK</span></div></div></section>

      <section className="section-shell contact-section" id="contact"><div className="section-heading"><span className="section-index">04 / THE NEXT THING</span><span className="section-kicker">Open to possibilities</span></div><div className="contact-content"><div><p className="eyebrow"><span className="eyebrow-line"/> HAVE AN IDEA IN MIND?</p><h2>Let’s make<br /><span className="gradient-text">it matter.</span></h2></div><div className="contact-aside"><p>Have a thoughtful project, an interesting challenge, or an idea worth exploring? I’m always interested in conversations that lead somewhere meaningful.</p><a className="button button-primary contact-button" href="mailto:hello@grok.dev">Start a conversation <ArrowUpRight size={16}/></a><span className="contact-note">NO PITCH DECK REQUIRED. JUST SAY HELLO.</span></div></div></section>

      <footer className="site-footer"><div className="section-shell"><div className="footer-main"><a className="wordmark footer-wordmark" href="#home"><span className="wordmark-symbol">G.</span><span>GROK<span className="wordmark-period">/</span></span></a><p>Building at the edge of<br />what’s possible.</p><div className="social-links">{socials.map(({label,href,icon: Icon})=><a href={href} key={label} aria-label={label} target="_blank" rel="noreferrer"><Icon size={17}/></a>)}</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} GROK. BUILT WITH INTENTION.</span><a href="#home">BACK TO TOP ↑</a><span>MADE OF CURIOSITY <Command size={12}/></span></div></div></footer>
    </main>
  );
}
