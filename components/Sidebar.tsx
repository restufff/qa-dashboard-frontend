"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useProjects } from "@/hooks/useProjects";

export default function Sidebar() {
  const pathname = usePathname();
  const { projects } = useProjects();

  return (
    <aside className="w-72 bg-slate-950 border-r border-slate-800 flex flex-col">
      {/* Header */}
      <div className="px-4 py-4 border-b border-slate-800">
        <h1 className="text-lg font-semibold">QOps Dashboard</h1>
        <p className="text-xs text-slate-400">Robot + Load Testing Intelligence</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-4">
        {/* Overview Link */}
        <Link
          href="/"
          className={`block rounded-md px-3 py-2 text-sm ${
            pathname === "/" ? "bg-slate-800 text-white" : "text-slate-300"
          }`}
        >
          Overview
        </Link>

        {/* Section title */}
        <p className="px-2 text-xs font-semibold text-slate-500 uppercase tracking-wide">
          Projects
        </p>

        {/* Project list */}
        {projects.map((project) => {
          const isProjectActive =
            pathname.startsWith(`/projects/${project.id}`) &&
            !pathname.includes("runs");

          const isRunActive = pathname.startsWith(
            `/projects/${project.id}/runs`
          );

          return (
            <div key={project.id} className="space-y-1">
              {/* Project main link */}
              <Link
                href={`/projects/${project.id}`}
                className={`block rounded-md px-3 py-2 text-sm truncate ${
                  isProjectActive
                    ? "bg-slate-800 text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {project.name}
              </Link>

              {/* Submenu: Run History */}
              <Link
                href={`/projects/${project.id}/runs`}
                className={`ml-4 block rounded-md px-3 py-1 text-xs truncate ${
                  isRunActive
                    ? "bg-slate-800 text-white"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                🧪 Run History
              </Link>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
