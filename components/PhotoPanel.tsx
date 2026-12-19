"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  label: string;
  photographer: string;
  sourceUrl: string;
  className?: string;
  priority?: boolean;
};

export default function PhotoPanel({
  src, alt, label, photographer, sourceUrl, className = "", priority = false,
}: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`photo-panel ${className} ${failed ? "photo-panel-failed" : ""}`}>
      <div className="photo-panel-media">
        {!failed ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 900px"
            quality={82}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            onError={() => setFailed(true)}
            className="photo-panel-image"
          />
        ) : (
          <div className="photo-panel-fallback" role="img" aria-label={alt} />
        )}
        <div className="photo-panel-shade" />
        <span className="photo-panel-label">{label}</span>
      </div>
      <figcaption>
        <span>IMAGE / {photographer}</span>
        <a href={sourceUrl} target="_blank" rel="noreferrer">Unsplash source ↗</a>
      </figcaption>
    </figure>
  );
}
