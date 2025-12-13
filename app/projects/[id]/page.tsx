"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useTestCases } from "@/hooks/useTestCases";
import TestCaseTable from "@/components/TestCaseTable";

export default function TestCasesPage() {
  const params = useParams();
  const projectId = Number(params?.id);

  // ⛔ Guard ID
  if (!projectId) {
    return <div className="p-6">Invalid project</div>;
  }

  const { testCases, isLoading, isError } = useTestCases(projectId);

  if (isLoading) return <div className="p-6">Loading test cases...</div>;
  if (isError) return <div className="p-6">Failed to load test cases</div>;

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Test Case Repository</h1>

        <Link
          href={`/projects/${projectId}/test-cases/new`}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + New Test Case
        </Link>
      </div>

      <TestCaseTable cases={testCases} projectId={projectId} />
    </div>
  );
}
