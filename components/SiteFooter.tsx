import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link href="/" className="brand" aria-label="Grok-ore home">
          <Image src="/brand/grokore-emblem.webp" alt="" width={40} height={40} />
          <span>GROK-ORE<span className="brand-dot">.</span></span>
        </Link>
        <p>More than tech.<br /><strong>It’s intelligence.</strong></p>
        <div className="socials">
          <a href="https://github.com/grok369-cyber" aria-label="GitHub">
            <Github aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} GROK-ORE · SUPER INTELLIGENCE</span>
        <span>IDEAS INTO IMPACT <ArrowUpRight size={12} aria-hidden="true" /></span>
      </div>
    </footer>
  );
}
