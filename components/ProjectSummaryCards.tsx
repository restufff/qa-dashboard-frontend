import { ProjectSummary } from "@/lib/types";

export default function ProjectSummaryCards({ summary }: { summary: ProjectSummary }) {
  const p = summary.project;
  const run = summary.last_test_run;
  const load = summary.last_load_run;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="border rounded-xl bg-slate-900 p-4">
        <h3 className="text-sm text-slate-400">Project</h3>
        <p className="text-lg font-semibold">{p.name}</p>
        <p className="text-xs text-slate-500">{p.description}</p>
      </div>

      <div className="border rounded-xl bg-slate-900 p-4">
        <h3 className="text-sm text-slate-400">Functional Summary</h3>
        {run ? (
          <>
            <p className="text-lg">
              {summary.overall_pass_rate?.toFixed(1) ?? "—"}%
            </p>
            <p className="text-xs text-slate-500">{run.total} cases</p>
          </>
        ) : (
          <p className="text-xs text-slate-500">No test runs yet.</p>
        )}
      </div>

      <div className="border rounded-xl bg-slate-900 p-4">
        <h3 className="text-sm text-slate-400">Load Summary</h3>
        {load ? (
          <>
            <p className="text-lg">
              {summary.last_load_failure_rate?.toFixed(1) ?? "—"}%
            </p>
            <p className="text-xs text-slate-500">
              {load.total_requests} req
            </p>
          </>
        ) : (
          <p className="text-xs text-slate-500">No load runs yet.</p>
        )}
      </div>
    </div>
  );
}
