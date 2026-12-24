"use client";

import Image from "next/image";
import Link from "next/link";
import { startTransition, useState, ViewTransition } from "react";
import type { Project } from "@/content/stories";

/** All projects, as large photos or as a list. The photos move from one arrangement to the other. */
export function ProjectIndex({ projects }: { projects: readonly Project[] }) {
  const [view, setView] = useState<"photos" | "list">("photos");
  return (
    <>
      <div role="group" aria-label="Show projects as" className="switch">
        {(["photos", "list"] as const).map((v) => (
          <button key={v} type="button" aria-pressed={view === v} onClick={() => startTransition(() => setView(v))}>{v === "photos" ? "Photos" : "List"}</button>
        ))}
      </div>
      <ul className={view === "photos" ? "index-photos" : "index-list"}>
        {projects.map(({ slug, name, kind, place, area, photo, href, summary }) => (
          <li key={slug}>
            <Link href={href} className="project">
              <ViewTransition name={`photo-${slug}`} share="open" update="open" default="none">
                <div className="photo"><Image src={photo.src} alt="" width={photo.width} height={photo.height} sizes="(min-width: 60rem) 45vw, 92vw" /></div>
              </ViewTransition>
              <h2 className="title-small">{name}</h2>
              <p className="project-facts">{kind} in {place}, {area}</p>
              <p className="project-summary">{summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
