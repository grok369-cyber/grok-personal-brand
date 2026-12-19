import { ArrowUpRight, Github, Instagram, Linkedin, Mail } from "lucide-react";
import PhotoPanel from "@/components/PhotoPanel";

const email = "grok369f@gmail.com";

export default function Contact() {
  return (
    <section className="page-wrap inner-page contact-page">
      <p className="eyebrow" data-reveal="up"><i /> 04 / THE NEXT THING</p>
      <h1 data-reveal="up">Let’s make<br /><span className="gradient">it matter.</span></h1>
      <div className="split-copy" data-reveal="up">
        <p className="lead">Have a thoughtful project, an interesting challenge, or an idea worth exploring?</p>
        <div>
          <p>I’m interested in conversations that lead somewhere meaningful — collaborations, experiments, ambitious ideas and useful problems to solve.</p>
          <a className="button primary mail-button" href={`mailto:${email}`}><Mail size={16} /> Email me <ArrowUpRight size={16} /></a>
          <a className="contact-email" href={`mailto:${email}`}>{email}</a>
        </div>
      </div>
      <PhotoPanel
        src="https://images.unsplash.com/photo-1758873269811-4e62e346b4b7?auto=format&fit=crop&w=1800&q=82"
        alt="Creative collaborators discussing a project and sharing ideas"
        label="GOOD IDEAS GET BETTER WHEN THEY ARE SHARED"
        photographer="Vitaly Gariev"
        sourceUrl="https://unsplash.com/photos/diverse-team-collaborating-on-a-project-in-an-office-PSksbOVDhWk"
        className="contact-photo"
      />
      <div className="contact-socials" data-reveal="up">
        <a href="https://github.com/grok369-cyber"><Github /> GitHub <ArrowUpRight /></a>
        <a href="https://www.linkedin.com/"><Linkedin /> LinkedIn <ArrowUpRight /></a>
        <a href="https://www.instagram.com/"><Instagram /> Instagram <ArrowUpRight /></a>
      </div>
    </section>
  );
}
