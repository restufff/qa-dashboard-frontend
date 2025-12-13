"use client";

import Link from "next/link";
import { useProjects } from "@/hooks/useProjects";

export default function HomePage() {
  const { projects, isLoading, isError } = useProjects();

  if (isLoading) return <div>Loading...</div>;

  if (projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] gap-4">
        <h2 className="text-xl font-semibold">No projects yet</h2>
        <p className="text-gray-400">
          Create your first project to start managing test cases
        </p>

        <Link
          href="/projects/new"
          className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-500"
        >
          ➕ Create Project
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* existing project list */}
    </div>
  );
}
