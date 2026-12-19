import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import PhotoPanel from "@/components/PhotoPanel";

const projects = [
  {
    n: "01", name: "Savio Secondary School", type: "DIGITAL EXPERIENCE / EDUCATION",
    desc: "A modern school platform designed to bring its story, learning community and information together in one accessible experience.",
    tags: ["Next.js", "TypeScript", "Sanity"], href: "https://savio-secondary-school.vercel.app",
    image: "https://images.unsplash.com/photo-1758270705290-62b6294dd044?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Students gathered around a laptop in a collaborative learning environment",
    photographer: "Vitaly Gariev",
    sourceUrl: "https://unsplash.com/photos/diverse-group-of-students-gathered-around-laptop-kp7qkHTgSKc",
  },
  {
    n: "02", name: "Consistency", type: "DESIGN ENGINEERING / AI WORKFLOWS",
    desc: "A reusable experience standard for building digital products with a consistent level of craft, usability, accessibility and performance.",
    tags: ["Design systems", "AI", "Accessibility"], href: "https://github.com/grok369-cyber/Consistency-",
    image: "https://images.unsplash.com/photo-1754039984985-ef607d80113a?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Developer workspace with code on several monitors",
    photographer: "Jakub Żerdzicki",
    sourceUrl: "https://unsplash.com/photos/code-displayed-on-computer-screens-v-jFS1AsHXo",
  },
  {
    n: "03", name: "Experiments & prototypes", type: "RESEARCH / EXPLORATION",
    desc: "A growing collection of explorations across emerging technology, interface design, automation and new ways to turn ideas into useful tools.",
    tags: ["Prototyping", "AI", "Creative tech"], href: "https://github.com/grok369-cyber",
    image: "https://images.unsplash.com/photo-1796057880433-077b42422fc5?auto=format&fit=crop&w=1200&q=82",
    imageAlt: "Abstract neural network visualization with blue and pink interconnected nodes",
    photographer: "Solen Feyissa",
    sourceUrl: "https://unsplash.com/photos/neural-network-with-interconnected-spheres-z4C8_KK6SbE",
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
            <a className="work-art work-photo-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>
              <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw" quality={82} loading="lazy" className="work-photo-image" />
              <span className="work-photo-shade" />
              <small>{project.n} / FEATURED</small>
              <span className="work-open"><ExternalLink aria-hidden="true" /></span>
            </a>
            <p className="work-photo-credit">PHOTO: {project.photographer} · <a href={project.sourceUrl} target="_blank" rel="noreferrer">UNSPLASH</a></p>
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
