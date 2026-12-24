import type { Metadata } from "next";
import { ProjectIndex } from "@/components/project-index";
import { PROJECTS } from "@/content/stories";

export const metadata: Metadata = {
  title: "Projects",
  description: "Three project stories and one reading room, each shown with the materials it is made of.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="page wrap">
      <h1 className="display">Projects</h1>
      <p className="lead">Each story goes through the rooms one by one, with the samples beside them and a plan at the end.</p>
      <ProjectIndex projects={PROJECTS} />
    </div>
  );
}
