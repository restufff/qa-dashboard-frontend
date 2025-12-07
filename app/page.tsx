"use client";

import Link from "next/link";
import { useProjects } from "@/hooks/useProjects";

export default function HomePage() {
  const { projects, isLoading, isError } = useProjects();

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-xl font-semibold">Project Overview</h2>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading && <p>Loading projects...</p>}
        {isError && <p className="text-red-500">Error fetching projects.</p>}
        {projects.map((p) => (
          <Link
            key={p.id}
            href={`/projects/${p.id}`}
            className="rounded-xl border p-4 bg-slate-900 hover:border-sky-500"
          >
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-xs text-slate-400 mt-1">{p.description}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
