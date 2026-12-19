import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import BrandArtwork from "@/components/BrandArtwork";

const projects = [
  {
    n: "01",
    name: "Savio Secondary School",
    type: "DIGITAL EXPERIENCE / EDUCATION",
    desc: "A modern school platform designed to bring its story, learning community and information together in one accessible experience.",
    tags: ["Next.js", "TypeScript", "Sanity"],
    href: "https://savio-secondary-school.vercel.app",
    tone: "violet",
  },
  {
    n: "02",
    name: "Consistency",
    type: "DESIGN ENGINEERING / AI WORKFLOWS",
    desc: "A reusable experience standard for building digital products with a consistent level of craft, usability, accessibility and performance.",
    tags: ["Design systems", "AI", "Accessibility"],
    href: "https://github.com/grok369-cyber/Consistency-",
    tone: "blue",
  },
  {
    n: "03",
    name: "Experiments & prototypes",
    type: "RESEARCH / EXPLORATION",
    desc: "A growing collection of explorations across emerging technology, interface design, automation and new ways to turn ideas into useful tools.",
    tags: ["Prototyping", "AI", "Creative tech"],
    href: "https://github.com/grok369-cyber",
    tone: "pink",
  },
];

export default function Work() {
  return (
    <section className="page-wrap inner-page">
      <p className="eyebrow" data-reveal="up"><i /> 03 / SELECTED WORK</p>
      <h1 data-reveal="up">Ideas made<br /><span className="gradient">tangible.</span></h1>
      <p className="page-intro" data-reveal="up">A selection of projects, systems and explorations. The work is always evolving — this is a snapshot, not the finish line.</p>
      <div className="work-grid">
        {projects.map((project) => (
          <article data-reveal="up" className="work-card" key={project.n}>
            <a className={`work-art ${project.tone}`} href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>
              <div className="art-grid" aria-hidden="true" />
              <BrandArtwork className="project-brand-art" alt="Grok-ore angular intelligence emblem" />
              <span className="work-open"><ExternalLink aria-hidden="true" /></span>
              <small>{project.n} / FEATURED</small>
            </a>
            <p className="work-type">{project.type}</p>
            <h2>{project.name}</h2>
            <p>{project.desc}</p>
            <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <a className="work-link" href={project.href} target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={15} /></a>
          </article>
        ))}
      </div>
      <div className="blueprint-note" data-reveal="up">
        <span>MORE IN PROGRESS</span>
        <strong>Every experiment is a chance to discover a better way.</strong>
        <Link href="/contact">Start a conversation <ArrowUpRight size={14} /></Link>
      </div>
    </section>
  );
}
