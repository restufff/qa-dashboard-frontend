"use client";

export default function EvidenceList({ evidences, onDelete }: any) {
  if (!evidences || evidences.length === 0) {
    return <div className="text-slate-500">No evidence yet.</div>;
  }

  return (
    <div className="space-y-3">
      {evidences.map((ev: any) => (
        <div
          key={ev.id}
          className="border rounded p-3 flex justify-between items-center"
        >
          <div>
            <div className="font-medium">{ev.file_name}</div>
            <a
              href={ev.web_view_link}
              target="_blank"
              className="text-sm text-blue-600 hover:underline"
            >
              View on Google Drive
            </a>
          </div>

          <button
            onClick={() => onDelete(ev.id)}
            className="text-red-600 text-sm"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
