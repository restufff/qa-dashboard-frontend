"use client";

import { useState } from "react";
import { createProject } from "@/hooks/useProjects";

type Props = {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
};

export default function CreateProjectModal({ open, onClose, onCreated }: Props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  if (!open) return null;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);

    if (!name.trim()) {
      setErr("Project name is required.");
      return;
    }

    try {
      setSubmitting(true);
      await createProject({ name: name.trim(), description: description.trim() || undefined });
      setName("");
      setDescription("");
      onCreated();
      onClose();
    } catch (e: any) {
      setErr(e?.message ?? "Failed to create project.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-slate-900 text-white shadow-xl border border-slate-800">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div className="text-lg font-semibold">Create Project</div>
          <button
            onClick={onClose}
            className="rounded-lg px-3 py-1 text-slate-300 hover:bg-slate-800"
          >
            ✕
          </button>
        </div>

        <form onSubmit={onSubmit} className="px-6 py-5 space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-slate-300">Name</label>
            <input
              className="w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 outline-none focus:border-slate-600"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. DashboardQA"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Description (optional)</label>
            <textarea
              className="w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 outline-none focus:border-slate-600 min-h-[96px]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description..."
            />
          </div>

          {err ? (
            <div className="rounded-xl border border-red-800 bg-red-950/40 px-4 py-3 text-sm text-red-200">
              {err}
            </div>
          ) : null}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2 text-slate-200 hover:bg-slate-800"
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-white text-slate-900 px-4 py-2 font-semibold hover:bg-slate-200 disabled:opacity-60"
              disabled={submitting}
            >
              {submitting ? "Creating..." : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
