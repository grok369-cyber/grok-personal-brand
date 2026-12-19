import { ArrowUpRight, Github, Instagram, Linkedin, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section className="page-wrap inner-page contact-page">
      <p className="eyebrow"><i /> 04 / THE NEXT THING</p>
      <h1>Let’s make<br /><span className="gradient">it matter.</span></h1>
      <div className="split-copy">
        <p className="lead">Have a thoughtful project, an interesting challenge, or an idea worth exploring?</p>
        <div>
          <p>I’m interested in conversations that lead somewhere meaningful — collaborations, experiments, ambitious ideas and useful problems to solve.</p>
          <a className="button primary mail-button" href="mailto:hello@grok.dev"><Mail size={16} /> Start a conversation <ArrowUpRight size={16} /></a>
          <small className="placeholder-note">The email address is a temporary placeholder and needs your preferred public contact address.</small>
        </div>
      </div>
      <div className="contact-socials">
        <a href="https://github.com/grok369-cyber"><Github /> GitHub <ArrowUpRight /></a>
        <a href="https://www.linkedin.com/"><Linkedin /> LinkedIn <ArrowUpRight /></a>
        <a href="https://www.instagram.com/"><Instagram /> Instagram <ArrowUpRight /></a>
      </div>
    </section>
  );
}
