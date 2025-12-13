"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useTestCases } from "@/hooks/useTestCases";
import TestCaseTable from "@/components/TestCaseTable";

export default function TestCasesPage() {
  const { id } = useParams();
  const projectId = Number(id);
  const { testCases, isLoading } = useTestCases(projectId);

  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <h1 className="text-xl font-semibold">Test Case Repository</h1>

        <Link
          href={`/projects/${projectId}/test-cases/new`}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + New Test Case
        </Link>
      </div>

      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <TestCaseTable cases={testCases} projectId={projectId} />
      )}
    </div>
  );
}
