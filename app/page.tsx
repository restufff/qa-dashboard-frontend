"use client";

import Link from "next/link";
import { useState } from "react";
import { useProjects } from "@/hooks/useProjects";
import CreateProjectModal from "@/components/CreateModalProject";

export default function HomePage() {
  const { projects, isLoading, isError, mutate } = useProjects();
  const [open, setOpen] = useState(false);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold">Project Overview</h1>
        </div>

        <div className="mt-6">
          {isLoading ? (
            <div className="text-slate-300">Loading projects...</div>
          ) : isError ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
              <div className="text-red-300 font-semibold">There is no project here, try to create one</div>
              <div className="text-slate-300 mt-2 text-sm">
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => setOpen(true)}
                  className="rounded-xl bg-white text-slate-900 px-4 py-2 font-semibold hover:bg-slate-200"
                >
                  Create Project
                </button>
              </div>
            </div>
          ) : projects.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-10 mt-8 text-center">
              <div className="text-xl font-semibold">No projects yet</div>
              <div className="text-slate-300 mt-2">
                Create your first project to start tracking test runs, load runs, and test cases.
              </div>
              <div className="mt-6">
                <button
                  onClick={() => setOpen(true)}
                  className="rounded-xl bg-white text-slate-900 px-5 py-3 font-semibold hover:bg-slate-200"
                >
                  Create First Project
                </button>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4 mt-8">
              {projects.map((p: any) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6 hover:bg-slate-900/50 transition"
                >
                  <div className="text-lg font-semibold">{p.name}</div>
                  <div className="text-slate-300 mt-2 text-sm">
                    {p.description || "No description"}
                  </div>
                  <div className="text-slate-500 mt-4 text-xs">
                    Created: {new Date(p.created_at).toLocaleString()}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <CreateProjectModal
        open={open}
        onClose={() => setOpen(false)}
        onCreated={() => mutate()}
      />
    </main>
  );
}
