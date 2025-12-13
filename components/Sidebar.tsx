"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

export default function Sidebar() {
  const params = useParams();
  const projectId = params?.id;

  // ⛔ Jangan render sidebar kalau projectId belum ada
  if (!projectId) return null;

  return (
    <aside className="w-64 bg-slate-900 text-white h-screen p-5 flex flex-col gap-4">
      <div className="text-xl font-bold mb-4">QOps</div>

      <Link href={`/projects/${projectId}`} className="hover:text-blue-300">
        Dashboard
      </Link>

      <Link
        href={`/projects/${projectId}/test-cases`}
        className="hover:text-blue-300"
      >
        Test Cases
      </Link>

      <Link
        href={`/projects/${projectId}/test-runs`}
        className="hover:text-blue-300"
      >
        Test Runs
      </Link>

      <Link
        href={`/projects/${projectId}/load-tests`}
        className="hover:text-blue-300"
      >
        Load Tests
      </Link>
    </aside>
  );
}
