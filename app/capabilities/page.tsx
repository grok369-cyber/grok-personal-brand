import { BrainCircuit, Code2, Layers3, Rocket, Workflow } from "lucide-react";
import PhotoPanel from "@/components/PhotoPanel";

const items = [
  { n: "01", icon: Code2, title: "Build digital products", desc: "From first sketch to shipped experience — thoughtful interfaces, practical engineering and the details that make products feel complete.", tags: "PRODUCT ENGINEERING · WEB · INTERFACES" },
  { n: "02", icon: BrainCircuit, title: "Explore intelligent systems", desc: "Experimenting with AI, automation and emerging technologies to understand what is possible and where real value can be created.", tags: "AI · AUTOMATION · EXPERIMENTATION" },
  { n: "03", icon: Layers3, title: "Shape ideas and identities", desc: "Connecting design, storytelling and strategy to give ideas a clear identity and a compelling place in the world.", tags: "DESIGN · BRAND · CREATIVE DIRECTION" },
  { n: "04", icon: Workflow, title: "Connect the pieces", desc: "Thinking across disciplines, workflows and systems to turn disconnected parts into coherent experiences.", tags: "SYSTEMS · WORKFLOWS · STRATEGY" },
];

export default function Capabilities() {
  return (
    <section className="page-wrap inner-page">
      <p className="eyebrow" data-reveal="up"><i /> 02 / THE PRACTICE</p>
      <h1 data-reveal="up">Different disciplines.<br /><span className="gradient">One curious mind.</span></h1>
      <p className="page-intro" data-reveal="up">I like connecting dots across disciplines — because the most interesting solutions rarely live inside just one.</p>
      <div className="capability-visual-grid" data-reveal="up">
        <PhotoPanel
          src="https://images.unsplash.com/photo-1782155789607-1f3a0d3f949b?auto=format&fit=crop&w=1400&q=82"
          alt="Close-up three-dimensional rendering of a computer processor and circuit board"
          label="SYSTEMS / COMPUTATIONAL THINKING"
          photographer="Brecht Corbeel"
          sourceUrl="https://unsplash.com/photos/detailed-computer-circuit-board-with-a-central-processing-chip-WAXaQk7bQ-8"
        />
        <PhotoPanel
          src="https://images.unsplash.com/photo-1754548930550-be9fa88874f4?auto=format&fit=crop&w=1200&q=82"
          alt="Dark developer workspace with code and illuminated computer screens"
          label="SOFTWARE / DIGITAL CRAFT"
          photographer="Jakub Żerdzicki"
          sourceUrl="https://unsplash.com/photos/a-coders-workspace-filled-with-code-and-keyboards-FjtWczJWRlc"
        />
      </div>
      <div className="capability-list">
        {items.map(({ n, icon: Icon, title, desc, tags }) => (
          <article key={n} data-reveal="up" className="capability-row">
            <div className="cap-icon"><Icon /></div>
            <span className="row-number">{n}</span>
            <div><h2>{title}</h2><p>{desc}</p><small>{tags}</small></div>
            <Rocket className="row-arrow" />
          </article>
        ))}
      </div>
      <div className="blueprint-note" data-reveal="up"><span>OPERATING BELIEF</span><strong>Make technology useful. Make the experience matter.</strong></div>
    </section>
  );
}
