import type { Metadata } from "next";
import { ProjectIndexClient } from "@/components/ProjectIndexClient";
import { SELECTED_PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Project index",
  description:
    "Browse Studio Vellan's concept commissions in image or list view.",
};

export default function ProjectsIndexPage() {
  return (
    <div className="mx-auto max-w-[1360px] px-5 py-12 md:px-10 md:py-16">
      <header className="mb-10 max-w-2xl">
        <p className="font-display text-lg italic text-olive-text">
          Archive and commissions
        </p>
        <h1 className="mt-2 font-display text-4xl font-normal text-ink sm:text-5xl">
          Project index
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          Each commission is documented room by room with its spatial
          decisions, material palette, and schematic plan.
        </p>
      </header>

      <ProjectIndexClient projects={SELECTED_PROJECTS} />
    </div>
  );
}
