"use client";

import { useParams } from "next/navigation";
import { useRunCases, updateRunCase } from "@/hooks/useTestRunCases";

export default function TestRunExecutionPage() {
  const params = useParams();
  const projectId = Number(params?.id);
  const runId = Number(params?.runId);

  const { runCases, isLoading, mutate } = useRunCases(runId);

  if (!projectId || !runId) return <div className="p-6">Invalid</div>;
  if (isLoading) return <div className="p-6">Loading execution...</div>;

  async function handleStatus(runCaseId: number, status: string) {
    await updateRunCase(runCaseId, { status });
    mutate();
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-xl font-semibold">Test Run Execution</h1>

      <table className="w-full border text-sm">
        <thead className="bg-slate-100">
          <tr>
            <th className="p-2">Test Case</th>
            <th className="p-2">Status</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {runCases.map((rc: any) => (
            <tr key={rc.id} className="border-t">
              <td className="p-2">{rc.test_case.title}</td>
              <td className="p-2 capitalize">{rc.status}</td>
              <td className="p-2 flex gap-2">
                {["passed", "failed", "blocked"].map((s) => (
                  <button
                    key={s}
                    onClick={() => handleStatus(rc.id, s)}
                    className={`px-3 py-1 rounded text-white ${
                      s === "passed"
                        ? "bg-green-600"
                        : s === "failed"
                        ? "bg-red-600"
                        : "bg-yellow-500"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
