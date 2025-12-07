"use client";

import { useParams } from "next/navigation";
import { useProjectSummary } from "@/hooks/useProjectSummary";
import ProjectSummaryCards from "@/components/ProjectSummaryCards";

export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const projectId = Number(params.id);

  const { summary, isLoading, isError } = useProjectSummary(projectId);

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-semibold">Project #{projectId}</h2>

      {isLoading && <p>Loading...</p>}
      {isError && <p className="text-red-400">Error loading summary</p>}
      {summary && <ProjectSummaryCards summary={summary} />}
    </div>
  );
}
