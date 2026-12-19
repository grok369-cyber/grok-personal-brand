import Image from "next/image";
import PhotoPanel from "@/components/PhotoPanel";
import { Lightbulb, Target, Telescope } from "lucide-react";

export default function About() {
  return (
    <section className="page-wrap inner-page">
      <p className="eyebrow" data-reveal="up"><i /> 01 / THE PERSON</p>
      <h1 data-reveal="up">Curiosity is<br /><span className="gradient">the starting point.</span></h1>
      <div className="split-copy" data-reveal="up">
        <p className="lead">I’m Grok-ore. I’m drawn to the space where technology meets possibility — and where ideas become things people can actually use.</p>
        <div>
          <p>I enjoy understanding how things work, challenging the obvious approach, and making useful things from ideas. My interests move between software, design, experimentation, emerging technology and the business thinking that helps good ideas find their place.</p>
          <p>I believe meaningful work comes from staying curious, caring about the details, and being willing to build, test, learn and improve.</p>
        </div>
      </div>
      <PhotoPanel
        src="https://images.unsplash.com/photo-1758873269811-4e62e346b4b7?auto=format&fit=crop&w=1800&q=82"
        alt="Creative team discussing plans and ideas around a shared project table"
        label="CURIOSITY / COLLABORATION / PROBLEM SOLVING"
        photographer="Vitaly Gariev"
        sourceUrl="https://unsplash.com/photos/diverse-team-collaborating-on-a-project-in-an-office-PSksbOVDhWk"
        className="about-photo"
      />
      <div className="principle-grid" data-reveal="up">
        <article><Lightbulb aria-hidden="true" /><small>01</small><h3>Think clearly</h3><p>Understand the problem before reaching for a solution.</p></article>
        <article><Target aria-hidden="true" /><small>02</small><h3>Make boldly</h3><p>Give good ideas the courage and craft to become real.</p></article>
        <article><Telescope aria-hidden="true" /><small>03</small><h3>Stay curious</h3><p>Keep exploring. The next insight can come from anywhere.</p></article>
      </div>
      <figure className="blueprint-figure" data-reveal="up">
        <div className="blueprint-media">
          <span className="blueprint-skeleton" aria-hidden="true" />
          <Image src="/brand/grokore-blueprint.webp" alt="Grok-ore emblem technical blueprint showing alternate crest and wordmark treatments" fill sizes="(max-width: 640px) 100vw, 50vw" loading="lazy" />
        </div>
        <figcaption>GROK-ORE / EMBLEM STUDY — TECHNICAL VARIANTS AND FORM DETAILS</figcaption>
      </figure>
      <div className="blueprint-note" data-reveal="up">
        <span>GROK-ORE / DESIGN PRINCIPLE</span>
        <strong>Intelligence is not just what you know. It’s what you make possible.</strong>
      </div>
    </section>
  );
}
