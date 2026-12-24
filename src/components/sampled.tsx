"use client";

import Image from "next/image";
import { useId, useState, ViewTransition, type ReactNode } from "react";
import { MATERIALS } from "@/content/materials";
import type { MaterialId, SampledPhoto } from "@/content/types";

export function Cut({ material }: { material: MaterialId }) {
  const { shape } = MATERIALS[material];
  return (
    <span className="cut" style={{ aspectRatio: shape }}>
      <Image src={`/samples/${material}.webp`} alt="" fill sizes="160px" />
    </span>
  );
}

type Props = {
  photo: SampledPhoto;
  /** Places the text, photo and tray. See "Sampled photos" in globals.css. */
  layout: "hero" | "wide" | "tall" | "left" | "right" | "left-wide" | "right-wide";
  sizes: string;
  /** Loads the photo at once and shows the first sample's place for a moment, to explain what the tray does. */
  first?: boolean;
  /** Photos with the same name on two pages open into each other. */
  name?: string;
  children: ReactNode;
};

/** A photo with its material samples. Choosing a sample dims the photo, except where that material is. */
export function Sampled({ photo, layout, sizes, first = false, name, children }: Props) {
  const id = useId();
  const [chosen, setChosen] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const [used, setUsed] = useState(false);
  const lit = over ?? chosen;

  const picture = (
    <div className={first ? "photo" : "photo daylight"}>
      <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={sizes} preload={first} fetchPriority={first ? "high" : undefined} />
      {photo.samples.map(({ material, areas }, i) => (
        <svg key={material} className={MATERIALS[material].dark ? "dusk dusk-pale" : "dusk"} data-on={lit === i || undefined} data-intro={(first && i === 0 && !used) || undefined} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <filter id={`${id}b${i}`}><feGaussianBlur stdDeviation="0.9" /></filter>
          <mask id={`${id}m${i}`}>
            <rect width="100" height="100" fill="#fff" />
            <g filter={`url(#${id}b${i})`}>{areas.map((points, n) => <polygon key={n} points={points.join(" ")} />)}</g>
          </mask>
          <rect width="100" height="100" mask={`url(#${id}m${i})`} />
        </svg>
      ))}
    </div>
  );

  return (
    <div className={`sampled sampled-${layout}`}>
      <div className="sampled-text">{children}</div>
      <div className="sampled-photo">{name ? <ViewTransition name={name} share="open" default="none">{picture}</ViewTransition> : picture}</div>
      <div className="tray" role="group" aria-label="Materials in this photo. Choose one to light up its place.">
        {photo.samples.map(({ material, place }, i) => (
          <button
            key={material} type="button" className="sample" aria-pressed={chosen === i}
            onClick={() => { setUsed(true); setChosen(chosen === i ? null : i); }}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") { setUsed(true); setOver(i); } }}
            onPointerLeave={() => setOver(null)}
          >
            <Cut material={material} />
            <span className="sample-words"><b>{MATERIALS[material].name}</b> <span>{place}</span></span>
          </button>
        ))}
      </div>
    </div>
  );
}
