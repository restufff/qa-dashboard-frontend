import { TestRun } from "@/lib/types";
import Link from "next/link";

export default function TestRunList({ runs }: { runs: TestRun[] }) {
  if (!runs.length) {
    return <p className="text-slate-500 text-sm">No test runs yet.</p>;
  }

  return (
    <div className="space-y-2">
      {runs.map((run) => (
        <div
          key={run.id}
          className="flex justify-between items-center bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 hover:border-sky-500"
        >
          <div>
            <p className="font-medium">{run.name}</p>
            <p className="text-xs text-slate-400">
              Build {run.build} — env {run.environment}
            </p>
          </div>

          <span
            className={`px-2 py-1 text-xs rounded ${
              run.status === "passed"
                ? "bg-green-600 text-white"
                : run.status === "failed"
                ? "bg-red-600 text-white"
                : run.status === "mixed"
                ? "bg-yellow-500 text-black"
                : "bg-slate-600 text-white"
            }`}
          >
            {run.status.toUpperCase()}
          </span>
        </div>
      ))}
    </div>
  );
}
