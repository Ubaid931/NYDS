"use client";

import { useState } from "react";
import { CheckCircle2, FileUp } from "lucide-react";
import { SUBMISSION_STATUSES, formatEditorialDate } from "@/lib/constants";

export interface AdminSubmission {
  id: string;
  referenceCode: string;
  title: string;
  subtitle: string | null;
  authorName: string;
  authorEmail: string;
  authorBio: string | null;
  category: string;
  summary: string;
  content: string;
  attachmentUrl: string | null;
  status: string;
  editorialNotes: string | null;
  promotedArticleId: string | null;
  createdAt: string;
}

export function SubmissionsTab({
  submissions,
  onRefresh,
  notify,
}: {
  submissions: AdminSubmission[];
  onRefresh: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(
    submissions[0]?.id || null
  );
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const active = submissions.find((s) => s.id === selectedId) || submissions[0] || null;

  async function updateSubmission(
    sub: AdminSubmission,
    status: string,
    promoteToStatus?: "DRAFT" | "PUBLISHED"
  ) {
    setBusy(true);
    try {
      const editorialNotes =
        notesDraft[sub.id] !== undefined ? notesDraft[sub.id] : sub.editorialNotes;

      const res = await fetch(`/api/admin/submissions/${sub.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          editorialNotes,
          ...(promoteToStatus ? { promoteToStatus } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Failed to update submission.");
        return;
      }

      if (promoteToStatus === "PUBLISHED") {
        notify("Submission approved and published live to KYDS Journal.");
      } else if (promoteToStatus === "DRAFT") {
        notify("Submission approved and converted to Journal Draft.");
      } else {
        notify(`Submission marked as ${status}.`);
      }
      await onRefresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-3xl font-medium text-[#1C1C1C]">
          Editorial Review Queue
        </h2>
        <p className="text-sm text-[#57534E]">
          Public submissions remain strictly private until reviewed and promoted here.
        </p>
      </div>

      {submissions.length === 0 ? (
        <div className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-8 text-sm text-[#57534E]">
          No manuscript submissions in the queue yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Queue List */}
          <div className="lg:col-span-5 space-y-3">
            {submissions.map((sub) => {
              const isSelected = active?.id === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSelectedId(sub.id)}
                  className={`w-full text-left rounded-sm border p-4 space-y-1.5 transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[#8B4230] bg-[#FAF9F6]"
                      : "border-[#E4DFD5] bg-[#FAF9F6]/70 hover:border-[#8B4230]/50"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em]">
                    <span className="font-mono text-[#57534E]">{sub.referenceCode}</span>
                    <span
                      className={`rounded-sm px-2 py-0.5 font-semibold ${
                        sub.status === "APPROVED"
                          ? "bg-[#2F4838]/10 text-[#2F4838]"
                          : sub.status === "DECLINED"
                            ? "bg-[#8B4230]/10 text-[#8B4230]"
                            : "bg-[#E4DFD5] text-[#1C1C1C]"
                      }`}
                    >
                      {sub.status}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-[#1C1C1C]">
                    {sub.title}
                  </h3>
                  <p className="text-xs text-[#57534E]">
                    {sub.authorName} • {sub.category}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Manuscript Review Panel */}
          {active && (
            <div className="lg:col-span-7 rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-6 space-y-5">
              <div className="border-b border-[#E4DFD5] pb-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
                  <span className="font-semibold uppercase tracking-[0.14em] text-[#8B4230]">
                    {active.category}
                  </span>
                  <span>
                    {active.referenceCode} • Submitted {formatEditorialDate(active.createdAt)}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1C1C]">
                  {active.title}
                </h3>
                {active.subtitle && (
                  <p className="font-serif italic text-base text-[#57534E]">
                    {active.subtitle}
                  </p>
                )}
                <p className="text-xs text-[#3D3A36]">
                  <strong>Author:</strong> {active.authorName} ({active.authorEmail})
                  {active.authorBio ? ` — ${active.authorBio}` : ""}
                </p>
                {active.attachmentUrl && (
                  <a
                    href={active.attachmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B4230] underline underline-offset-2"
                  >
                    <FileUp className="w-3.5 h-3.5" />
                    Download Uploaded Attachment
                  </a>
                )}
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E]">
                  Summary
                </p>
                <p className="text-sm text-[#3D3A36] leading-relaxed">{active.summary}</p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E]">
                  Manuscript Text
                </p>
                <div className="max-h-72 overflow-y-auto rounded-sm border border-[#E4DFD5] bg-[#F3F0E8]/60 p-4 text-sm whitespace-pre-wrap leading-relaxed text-[#1C1C1C]">
                  {active.content}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E]">
                  Internal Editorial Notes
                </label>
                <textarea
                  rows={3}
                  value={notesDraft[active.id] ?? active.editorialNotes ?? ""}
                  onChange={(e) =>
                    setNotesDraft((prev) => ({ ...prev, [active.id]: e.target.value }))
                  }
                  placeholder="Feedback, revision requests, or fact-check notes..."
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E4DFD5]">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => updateSubmission(active, "APPROVED", "PUBLISHED")}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-[#2F4838] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#FAF9F6] hover:opacity-90 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Approve & Publish Now
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => updateSubmission(active, "APPROVED", "DRAFT")}
                  className="rounded-sm border border-[#1C1C1C] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#FAF9F6] cursor-pointer"
                >
                  Approve to Draft
                </button>
                {SUBMISSION_STATUSES.filter((s) => s !== "APPROVED").map((st) => (
                  <button
                    key={st}
                    type="button"
                    disabled={busy}
                    onClick={() => updateSubmission(active, st)}
                    className="rounded-sm border border-[#E4DFD5] px-3 py-2 text-xs font-medium text-[#57534E] hover:border-[#8B4230] hover:text-[#8B4230] cursor-pointer"
                  >
                    {st.replace("_", " ")}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
