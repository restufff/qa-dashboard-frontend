"use client";

import Link from "next/link";

export default function TestCaseList({ cases, projectId }: any) {
  return (
    <div className="space-y-4">
      {cases.map((c: any) => (
        <Link
          key={c.id}
          href={`/projects/${projectId}/test-cases/${c.id}`}
          className="block p-4 rounded border bg-white shadow hover:bg-slate-50"
        >
          <div className="font-semibold">{c.title}</div>
          <div className="text-sm text-slate-600">
            {c.priority?.toUpperCase() || "No Priority"}
          </div>
        </Link>
      ))}
    </div>
  );
}
