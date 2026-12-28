"use client";

import { useState } from "react";
import { APPLICATION_STATUSES, formatEditorialDate } from "@/lib/constants";

export interface AdminApplication {
  id: string;
  type: string;
  fullName: string;
  email: string;
  phone: string | null;
  organisation: string | null;
  message: string;
  status: string;
  createdAt: string;
}

export interface AdminContactMessage {
  id: string;
  name: string;
  email: string;
  enquiryType: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export function InboxTab({
  applications,
  messages,
  onRefresh,
  notify,
}: {
  applications: AdminApplication[];
  messages: AdminContactMessage[];
  onRefresh: () => Promise<void>;
  notify: (msg: string) => void;
}) {
  const [view, setView] = useState<"APPLICATIONS" | "MESSAGES">("APPLICATIONS");
  const [appFilter, setAppFilter] = useState<string>("ALL");

  async function updateAppStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      notify(`Application marked as ${status}.`);
      await onRefresh();
    }
  }

  async function toggleMessageRead(id: string, isRead: boolean) {
    const res = await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isRead }),
    });
    if (res.ok) {
      notify(isRead ? "Marked as read." : "Marked as unread.");
      await onRefresh();
    }
  }

  const visibleApps =
    appFilter === "ALL"
      ? applications
      : applications.filter((a) => a.type === appFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-medium text-[#1C1C1C]">
            Applications & Contact Inbox
          </h2>
          <p className="text-sm text-[#57534E]">
            Review membership, volunteer, partnership applications, and contact messages.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setView("APPLICATIONS")}
            className={`rounded-sm px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] cursor-pointer ${
              view === "APPLICATIONS"
                ? "bg-[#1C1C1C] text-[#FAF9F6]"
                : "border border-[#E4DFD5] bg-[#FAF9F6] text-[#57534E]"
            }`}
          >
            Applications ({applications.length})
          </button>
          <button
            type="button"
            onClick={() => setView("MESSAGES")}
            className={`rounded-sm px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] cursor-pointer ${
              view === "MESSAGES"
                ? "bg-[#1C1C1C] text-[#FAF9F6]"
                : "border border-[#E4DFD5] bg-[#FAF9F6] text-[#57534E]"
            }`}
          >
            Contact Inbox ({messages.length})
          </button>
        </div>
      </div>

      {view === "APPLICATIONS" ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {["ALL", "MEMBERSHIP", "VOLUNTEER", "COLLABORATION"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setAppFilter(t)}
                className={`rounded-sm px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  appFilter === t
                    ? "bg-[#8B4230] text-[#FAF9F6]"
                    : "border border-[#E4DFD5] bg-[#FAF9F6] text-[#57534E]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {visibleApps.map((app) => (
              <div
                key={app.id}
                className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em]">
                    <span className="font-semibold text-[#8B4230]">{app.type}</span>
                    <span className="rounded-sm bg-[#E4DFD5] px-2 py-0.5 font-semibold text-[#1C1C1C]">
                      {app.status}
                    </span>
                    <span className="text-[#57534E]">
                      • {formatEditorialDate(app.createdAt)}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {APPLICATION_STATUSES.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => updateAppStatus(app.id, st)}
                        className={`rounded-sm px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                          app.status === st
                            ? "bg-[#1C1C1C] text-[#FAF9F6]"
                            : "border border-[#E4DFD5] text-[#57534E] hover:border-[#8B4230]"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1C1C]">
                    {app.fullName}
                  </h3>
                  <p className="text-xs text-[#57534E]">
                    {app.email}
                    {app.phone ? ` • ${app.phone}` : ""}
                    {app.organisation ? ` • ${app.organisation}` : ""}
                  </p>
                </div>
                <p className="text-sm text-[#3D3A36] leading-relaxed">{app.message}</p>
              </div>
            ))}
            {visibleApps.length === 0 && (
              <p className="text-sm text-[#57534E]">No applications in this filter.</p>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-sm border p-5 space-y-2.5 ${
                msg.isRead
                  ? "border-[#E4DFD5] bg-[#FAF9F6]"
                  : "border-[#8B4230]/50 bg-[#F3F0E8]/70"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em]">
                  <span className="font-semibold text-[#8B4230]">
                    {msg.enquiryType}
                  </span>
                  {!msg.isRead && (
                    <span className="rounded-sm bg-[#8B4230] px-2 py-0.5 font-semibold text-[#FAF9F6]">
                      Unread
                    </span>
                  )}
                  <span className="text-[#57534E]">
                    • {formatEditorialDate(msg.createdAt)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleMessageRead(msg.id, !msg.isRead)}
                  className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] px-3 py-1 text-xs font-medium text-[#1C1C1C] hover:border-[#8B4230] cursor-pointer"
                >
                  {msg.isRead ? "Mark Unread" : "Mark Read"}
                </button>
              </div>

              <h3 className="font-serif text-xl font-semibold text-[#1C1C1C]">
                {msg.subject}
              </h3>
              <p className="text-xs text-[#57534E]">
                From: {msg.name} ({msg.email})
              </p>
              <p className="text-sm text-[#3D3A36] leading-relaxed">{msg.message}</p>
            </div>
          ))}
          {messages.length === 0 && (
            <p className="text-sm text-[#57534E]">No contact messages received yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
