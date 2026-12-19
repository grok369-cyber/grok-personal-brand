"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/capabilities", "Capabilities"],
  ["/work", "Work"],
  ["/contact", "Contact"],
] as const;

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape") setOpen(false);
    }}>
      <Link href="/" className="brand" aria-label="Grok-ore home" onClick={() => setOpen(false)}>
        <Image src="/brand/grokore-emblem.webp" alt="" width={40} height={40} priority />
        <span>GROK-ORE<span className="brand-dot">.</span></span>
      </Link>

      <button
        className="menu-toggle"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        aria-controls="primary-navigation"
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <nav id="primary-navigation" className={open ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
        {links.map(([href, label]) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={active ? "nav-link active" : "nav-link"}
              aria-current={active ? "page" : undefined}
            >
              {label}
            </Link>
          );
        })}
        <Link className="nav-contact" href="/contact" onClick={() => setOpen(false)}>
          Let’s talk <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </nav>
    </header>
  );
}
