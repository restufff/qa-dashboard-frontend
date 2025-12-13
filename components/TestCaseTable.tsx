"use client";

import Link from "next/link";

interface Props {
  cases: any[];
  projectId: number;
}

export default function TestCaseTable({ cases, projectId }: Props) {
  if (!Array.isArray(cases) || cases.length === 0) {
    return (
      <div className="text-slate-500">
        No test cases yet. Create your first test case.
      </div>
    );
  }

  return (
    <table className="w-full border-collapse text-sm">
      <thead className="bg-slate-100 text-left">
        <tr>
          <th className="p-3">Title</th>
          <th className="p-3">Priority</th>
          <th className="p-3">Automation</th>
          <th className="p-3">Actions</th>
        </tr>
      </thead>

      <tbody>
        {cases.map((c) => (
          <tr key={c.id} className="border-b hover:bg-slate-50">
            <td className="p-3">
              <Link
                href={`/projects/${projectId}/test-cases/${c.id}`}
                className="text-blue-600 hover:underline"
              >
                {c.title}
              </Link>
            </td>
            <td className="p-3">{c.priority || "-"}</td>
            <td className="p-3">{c.automation_type || "-"}</td>
            <td className="p-3">
              <Link
                href={`/projects/${projectId}/test-cases/${c.id}`}
                className="text-blue-600 hover:underline"
              >
                View
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
