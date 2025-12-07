"use client";

import { useParams } from "next/navigation";
import { useTestRuns } from "@/hooks/useTestRuns";
import TestRunList from "@/components/TestRunList";

export default function TestRunsPage() {
  const params = useParams<{ id: string }>();
  const projectId = Number(params.id);

  const { runs, isLoading, isError } = useTestRuns(projectId);

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-semibold">Test Run History</h2>

      {isLoading && <p>Loading...</p>}
      {isError && <p className="text-red-500">Error loading test runs</p>}

      <TestRunList runs={runs} />
    </div>
  );
}
