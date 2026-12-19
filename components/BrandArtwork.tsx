"use client";
import Image from "next/image";
import { useState } from "react";
type Props={className?:string;priority?:boolean;alt?:string};
export default function BrandArtwork({className="",priority=false,alt="Grok-ore angular intelligence emblem"}:Props){const [loaded,setLoaded]=useState(false);return <div className={`brand-artwork ${className} ${loaded?"is-loaded":""}`}><span className="image-skeleton" aria-hidden="true"/><Image src="/brand/grokore-emblem.webp" alt={alt} fill sizes="(max-width: 640px) 80vw, 42vw" priority={priority} loading={priority?undefined:"lazy"} onLoad={()=>setLoaded(true)} className="brand-artwork-image"/></div>}
