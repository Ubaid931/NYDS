"use client";

import { useState } from "react";
import { formatEditorialDate } from "@/lib/constants";

export interface AdminSiteContent {
  id: string;
  key: string;
  title: string;
  subtitle: string | null;
  body: string;
  metadataJson: string | null;
}

export interface AdminSubscriber {
  id: string;
  email: string;
  consented: boolean;
  active: boolean;
  createdAt: string;
}

export function ContentTab({
  contents,
  subscribers,
  onRefresh,
  notify,
}: {
  contents: AdminSiteContent[];
  subscribers: AdminSubscriber[];
  onRefresh: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [selectedKey, setSelectedKey] = useState(contents[0]?.key || "");
  const activeBlock = contents.find((c) => c.key === selectedKey) || contents[0];

  const [title, setTitle] = useState(activeBlock?.title || "");
  const [subtitle, setSubtitle] = useState(activeBlock?.subtitle || "");
  const [body, setBody] = useState(activeBlock?.body || "");
  const [metadataJson, setMetadataJson] = useState(activeBlock?.metadataJson || "");
  const [saving, setSaving] = useState(false);

  function selectBlock(block: AdminSiteContent) {
    setSelectedKey(block.key);
    setTitle(block.title);
    setSubtitle(block.subtitle || "");
    setBody(block.body);
    setMetadataJson(block.metadataJson || "");
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!activeBlock) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: activeBlock.key,
          title,
          subtitle,
          body,
          metadataJson: metadataJson || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Failed to update site content.");
        return;
      }
      notify(`Updated "${activeBlock.key}" content block.`);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  }

  const activeSubscribers = subscribers.filter((s) => s.active);

  return (
    <div className="space-y-10">
      <div className="space-y-5">
        <div>
          <h2 className="font-serif text-3xl font-medium text-[#1C1C1C]">
            Site Content Editor
          </h2>
          <p className="text-sm text-[#57534E]">
            Edit homepage headlines, announcements, vision, mission, story, and contact details without touching code.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-2">
            {contents.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => selectBlock(c)}
                className={`w-full text-left rounded-sm border px-4 py-3 text-xs transition-colors cursor-pointer ${
                  activeBlock?.key === c.key
                    ? "border-[#8B4230] bg-[#FAF9F6] font-semibold text-[#8B4230]"
                    : "border-[#E4DFD5] bg-[#FAF9F6]/70 text-[#1C1C1C] hover:border-[#8B4230]/50"
                }`}
              >
                <div className="uppercase tracking-[0.12em]">{c.key}</div>
                <div className="text-[11px] font-normal text-[#57534E] truncate mt-0.5">
                  {c.title}
                </div>
              </button>
            ))}
          </div>

          {activeBlock && (
            <form
              onSubmit={handleSave}
              className="lg:col-span-8 rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-6 space-y-4"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B4230]">
                Editing Block: {activeBlock.key}
              </p>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                  Body Copy *
                </label>
                <textarea
                  rows={5}
                  required
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 text-sm"
                />
              </div>

              {metadataJson && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1">
                    Structured Metadata (JSON)
                  </label>
                  <textarea
                    rows={4}
                    value={metadataJson}
                    onChange={(e) => setMetadataJson(e.target.value)}
                    className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3 py-2 font-mono text-xs"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={saving}
                className="rounded-sm bg-[#1C1C1C] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] hover:bg-[#8B4230] cursor-pointer"
              >
                {saving ? "Saving..." : "Save Site Content"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Newsletter Subscribers */}
      <div className="border-t border-[#E4DFD5] pt-8 space-y-4">
        <div>
          <h3 className="font-serif text-2xl font-medium text-[#1C1C1C]">
            Newsletter Subscribers ({activeSubscribers.length} Active)
          </h3>
          <p className="text-xs text-[#57534E]">
            Consented readers subscribed to the KYDS Dispatch.
          </p>
        </div>

        <div className="overflow-x-auto rounded-sm border border-[#E4DFD5] bg-[#FAF9F6]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E4DFD5] bg-[#F3F0E8] text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
              <tr>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Consented</th>
                <th className="px-4 py-3">Subscribed On</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4DFD5]">
              {subscribers.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-3 font-medium text-[#1C1C1C]">{s.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-sm px-2 py-0.5 text-[11px] font-semibold ${
                        s.active
                          ? "bg-[#2F4838]/10 text-[#2F4838]"
                          : "bg-[#E4DFD5] text-[#57534E]"
                      }`}
                    >
                      {s.active ? "ACTIVE" : "UNSUBSCRIBED"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#57534E]">
                    {s.consented ? "Yes" : "No"}
                  </td>
                  <td className="px-4 py-3 text-[#57534E]">
                    {formatEditorialDate(s.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
