import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import BrandArtwork from "@/components/BrandArtwork";
import PhotoPanel from "@/components/PhotoPanel";

export default function Home() {
  return (
    <>
      <section className="hero page-wrap" data-reveal="fade">
        <div className="eyebrow"><i /> GROK-ORE SUPER INTELLIGENCE · INDEPENDENT BUILDER</div>
        <div className="hero-grid">
          <div>
            <p className="micro-label">TECHNOLOGY × CREATIVITY × ENTREPRENEURSHIP</p>
            <h1>More than tech.<br /><span className="gradient">It’s intelligence.</span></h1>
            <p className="lead">I’m Grok-ore — exploring the frontier where ambitious ideas, emerging technology and creative thinking become meaningful things.</p>
            <div className="actions">
              <Link className="button primary" href="/work">Explore the work <ArrowUpRight size={16} /></Link>
              <Link className="text-link" href="/about">Discover the mind <ArrowDown size={15} /></Link>
            </div>
          </div>
          <div className="hero-emblem">
            <BrandArtwork className="hero-brand-art" priority alt="Grok-ore Super Intelligence emblem from the supplied brand artwork" />
          </div>
        </div>
        <div className="hero-bottom"><span>01 / A NEW PERSPECTIVE</span><span>EXPLORE THE SITE ↓</span></div>
      </section>

      <section className="statement" data-reveal="up">
        <div className="page-wrap statement-inner">
          <span className="micro-label">THE CORE IDEA</span>
          <h2>Technology is the medium.<br /><em>Intelligence is how we use it.</em></h2>
          <p>Curiosity is the starting point. Creation is the outcome.</p>
        </div>
      </section>

      <section className="page-wrap home-visuals" data-reveal="up">
        <div className="section-top"><span>IDEAS IN MOTION</span><span>INTELLIGENCE / CREATION / SYSTEMS</span></div>
        <div className="home-photo-grid">
          <PhotoPanel
            src="https://images.unsplash.com/photo-1796057880433-077b42422fc5?auto=format&fit=crop&w=1500&q=82"
            alt="Abstract neural network with interconnected blue and pink nodes"
            label="INTELLIGENCE / CONNECTED THINKING"
            photographer="Solen Feyissa"
            sourceUrl="https://unsplash.com/photos/neural-network-with-interconnected-spheres-z4C8_KK6SbE"
            className="home-photo-large"
          />
          <PhotoPanel
            src="https://images.unsplash.com/photo-1754039984985-ef607d80113a?auto=format&fit=crop&w=1200&q=82"
            alt="Developer workstation with source code displayed on multiple monitors"
            label="ENGINEERING / BUILDING"
            photographer="Jakub Żerdzicki"
            sourceUrl="https://unsplash.com/photos/code-displayed-on-computer-screens-v-jFS1AsHXo"
          />
        </div>
      </section>

      <section className="page-wrap home-paths" data-reveal="up">
        <div className="section-top"><span>EXPLORE GROK-ORE</span><span>01 — 03</span></div>
        <div className="path-grid">
          <Link data-reveal="up" href="/about"><small>01 / THE PERSON</small><h3>What drives me</h3><p>The thinking, principles and curiosity behind the work.</p><ArrowUpRight aria-hidden="true" /></Link>
          <Link data-reveal="up" href="/capabilities"><small>02 / THE PRACTICE</small><h3>What I explore</h3><p>Technology, creative systems and building useful products.</p><ArrowUpRight aria-hidden="true" /></Link>
          <Link data-reveal="up" href="/work"><small>03 / THE OUTPUT</small><h3>What I build</h3><p>Selected projects, experiments and things taking shape.</p><ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
