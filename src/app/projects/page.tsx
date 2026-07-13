import type { Metadata } from "next";
import ProjectsClient from "@/components/ProjectsClient";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore our drone photography projects: real estate, construction, events, industrial inspections, mapping, and cinematography.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
