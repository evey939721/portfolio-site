"use client";

import WorkDetail from "@/components/WorkDetail";
import type { Project } from "@/data/projects";

export default function WorkDetailClient({ project }: { project: Project }) {
  return <WorkDetail project={project} />;
}
