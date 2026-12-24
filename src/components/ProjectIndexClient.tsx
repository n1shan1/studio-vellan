"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ProjectSummary } from "@/data/projects";

export function ProjectIndexClient({
  projects,
}: {
  projects: ProjectSummary[];
}) {
  const [view, setView] = useState<"image" | "list">("image");

  function switchView(nextView: "image" | "list") {
    if (nextView === view) return;
    if (
      typeof document !== "undefined" &&
      "startViewTransition" in document &&
      window.matchMedia("(prefers-reduced-motion: no-preference)").matches
    ) {
      (
        document as Document & {
          startViewTransition: (cb: () => void) => void;
        }
      ).startViewTransition(() => {
        setView(nextView);
      });
      return;
    }
    setView(nextView);
  }

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
        <p className="text-sm text-ink-muted">
          {projects.length} concept commissions across residential and hospitality
        </p>

        <div
          role="group"
          aria-label="Project index view"
          className="inline-flex border border-hairline bg-plaster/50 p-1"
        >
          <button
            type="button"
            aria-pressed={view === "image"}
            onClick={() => switchView("image")}
            className={`min-h-9 px-4 py-1.5 text-sm transition-colors ${
              view === "image"
                ? "bg-ink text-limewash"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Image view
          </button>
          <button
            type="button"
            aria-pressed={view === "list"}
            onClick={() => switchView("list")}
            className={`min-h-9 px-4 py-1.5 text-sm transition-colors ${
              view === "list"
                ? "bg-ink text-limewash"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            List view
          </button>
        </div>
      </div>

      {view === "image" ? (
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const cardContent = (
              <>
                <div className="scroll-aperture overflow-hidden border border-hairline bg-plaster">
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    width={project.width}
                    height={project.height}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 32vw"
                    className="editorial-image-zoom aspect-[4/5] h-auto w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-hairline pb-2.5">
                  <h2 className="font-display text-2xl text-ink transition-colors group-hover:text-olive-text">
                    {project.title}
                  </h2>
                  <span className="text-xs text-olive-text">
                    {project.isAvailable ? "Read story" : "Preview"}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {project.summary}
                </p>
                <p className="mt-2 text-xs text-ink-muted">
                  {project.typology}, {project.location}
                </p>
              </>
            );

            return (
              <article key={project.slug}>
                {project.isAvailable ? (
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group block no-underline"
                  >
                    {cardContent}
                  </Link>
                ) : (
                  <div className="block">{cardContent}</div>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="visually-hidden">
              Studio Vellan project index
            </caption>
            <thead>
              <tr className="border-b border-hairline text-xs text-ink-muted">
                <th scope="col" className="py-3 pr-4 font-normal">
                  Project
                </th>
                <th scope="col" className="py-3 pr-4 font-normal">
                  Typology
                </th>
                <th scope="col" className="py-3 pr-4 font-normal">
                  Location
                </th>
                <th scope="col" className="py-3 pr-4 font-normal">
                  Status
                </th>
                <th scope="col" className="py-3 text-right font-normal">
                  Story
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {projects.map((project) => (
                <tr key={project.slug} className="hover:bg-plaster/40">
                  <th
                    scope="row"
                    className="py-5 pr-4 font-display text-xl font-normal text-ink"
                  >
                    {project.title}
                  </th>
                  <td className="py-5 pr-4 text-ink-muted">
                    {project.typology}
                  </td>
                  <td className="py-5 pr-4 text-ink-muted">
                    {project.location}
                  </td>
                  <td className="py-5 pr-4 text-ink-muted">{project.year}</td>
                  <td className="py-5 text-right">
                    {project.isAvailable ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex min-h-9 items-center text-olive-text underline decoration-hairline underline-offset-4 hover:decoration-olive"
                      >
                        Read story
                      </Link>
                    ) : (
                      <span className="text-xs text-ink-muted">
                        Preview only
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
