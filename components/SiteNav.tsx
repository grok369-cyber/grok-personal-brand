"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
const links=[["/","Home"],["/about","About"],["/capabilities","Capabilities"],["/work","Work"],["/contact","Contact"]];
export default function SiteNav(){const path=usePathname();const [open,setOpen]=useState(false);return <header className="site-header"><Link href="/" className="brand" aria-label="GroKore home"><Image src="/brand/grokore-emblem.webp" alt="" width={40} height={40} priority/><span>GROKORE<span className="brand-dot">.</span></span></Link><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open}>{open?<X/>:<Menu/>}</button><nav className={open?"main-nav nav-open":"main-nav"} aria-label="Main navigation">{links.map(([href,label])=><Link key={href} href={href} onClick={()=>setOpen(false)} className={path===href?"nav-link active":"nav-link"} aria-current={path===href?"page":undefined}>{label}</Link>)}<a className="nav-contact" href="mailto:hello@grok.dev">Let’s talk <ArrowUpRight size={14}/></a></nav></header>}
