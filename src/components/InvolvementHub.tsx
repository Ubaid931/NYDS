"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { EventRegistrationForm } from "@/components/EventRegistrationForm";

type TabId = "MEMBERSHIP" | "VOLUNTEER" | "COLLABORATION" | "EVENTS" | "JOURNAL";

interface OpenInitiative {
  id: string;
  title: string;
  eventDate?: string | null;
  venue?: string | null;
}

const TABS: { id: TabId; label: string; description: string }[] = [
  {
    id: "MEMBERSHIP",
    label: "Membership",
    description:
      "Express interest in becoming a KYDS Member to participate in policy working groups, reading salons, and institutional assemblies.",
  },
  {
    id: "VOLUNTEER",
    label: "Volunteer",
    description:
      "Join our editorial, hospitality, research, or campus outreach volunteer desks for upcoming summits and workshops.",
  },
  {
    id: "COLLABORATION",
    label: "Collaboration",
    description:
      "Propose academic partnerships, university reading-room collaborations, or joint civic dialogues with KYDS.",
  },
  {
    id: "EVENTS",
    label: "Event Registration",
    description:
      "Register directly for open KYDS programmes, summits, and upcoming seminars.",
  },
  {
    id: "JOURNAL",
    label: "Journal Submission",
    description:
      "Contribute essays, perspectives, poetry, or research to the KYDS Journal editorial review queue.",
  },
];

export function InvolvementHub({
  openInitiatives,
}: {
  openInitiatives: OpenInitiative[];
}) {
  const [activeTab, setActiveTab] = useState<TabId>("MEMBERSHIP");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const activeConfig = TABS.find((t) => t.id === activeTab)!;

  async function handleApplicationSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (
      activeTab !== "MEMBERSHIP" &&
      activeTab !== "VOLUNTEER" &&
      activeTab !== "COLLABORATION"
    ) {
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: activeTab,
          fullName,
          email,
          phone,
          organisation,
          message,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to submit application.");
        return;
      }

      setStatus("success");
      setFeedback(data.message);
      setFullName("");
      setEmail("");
      setPhone("");
      setOrganisation("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <div className="space-y-8">
      {/* Clean Tab Strip */}
      <div
        role="tablist"
        aria-label="Participation Options"
        className="flex flex-wrap gap-2 border-b border-[#E4DFD5] pb-4"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveTab(tab.id);
                setStatus("idle");
                setFeedback("");
              }}
              className={`rounded-sm px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                active
                  ? "bg-[#1C1C1C] text-[#FAF9F6]"
                  : "border border-[#E4DFD5] bg-[#FAF9F6] text-[#3D3A36] hover:border-[#8B4230] hover:text-[#8B4230]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content Panel */}
      <div className="rounded-sm border border-[#E4DFD5] bg-[#F3F0E8]/70 p-6 sm:p-9 space-y-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-serif text-3xl font-medium text-[#1C1C1C]">
            {activeConfig.label}
          </h2>
          <p className="text-sm leading-relaxed text-[#57534E]">
            {activeConfig.description}
          </p>
        </div>

        {activeTab === "EVENTS" ? (
          openInitiatives.length > 0 ? (
            <EventRegistrationForm availableInitiatives={openInitiatives} />
          ) : (
            <div className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-6 text-sm text-[#57534E]">
              There are currently no open event registrations. Please check back or subscribe to the KYDS Dispatch in the footer for upcoming dates.
            </div>
          )
        ) : activeTab === "JOURNAL" ? (
          <div className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-6 sm:p-8 space-y-4">
            <h3 className="font-serif text-2xl font-medium text-[#1C1C1C]">
              Ready to submit your writing?
            </h3>
            <p className="text-sm leading-relaxed text-[#57534E] max-w-xl">
              Our dedicated manuscript portal covers all six sections of the KYDS Journal, supports file uploads, and enters your piece directly into our private editorial review queue.
            </p>
            <Link
              href="/journal/submit"
              className="inline-flex items-center gap-2 rounded-sm bg-[#1C1C1C] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] hover:bg-[#8B4230]"
            >
              Open Journal Submission Portal
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : status === "success" ? (
          <div className="rounded-sm border border-[#2F4838]/30 bg-[#FAF9F6] p-6 space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#2F4838] mt-0.5 shrink-0" />
              <div className="space-y-1">
                <p className="font-serif text-xl font-semibold text-[#1C1C1C]">
                  Application Logged
                </p>
                <p className="text-sm text-[#3D3A36]">{feedback}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setFeedback("");
              }}
              className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8B4230] underline underline-offset-4 cursor-pointer"
            >
              Submit another response
            </button>
          </div>
        ) : (
          <form onSubmit={handleApplicationSubmit} className="space-y-4 max-w-3xl">
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inv-name"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="inv-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="inv-email"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="inv-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.org"
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inv-phone"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="inv-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 ..."
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="inv-org"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
                >
                  {activeTab === "COLLABORATION"
                    ? "Organisation / Institution *"
                    : "University / Institution / City"}
                </label>
                <input
                  id="inv-org"
                  type="text"
                  required={activeTab === "COLLABORATION"}
                  value={organisation}
                  onChange={(e) => setOrganisation(e.target.value)}
                  placeholder="Campus, society, or organisation"
                  className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="inv-message"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
              >
                {activeTab === "COLLABORATION"
                  ? "Partnership Proposal *"
                  : "Statement of Interest & Skills *"}
              </label>
              <textarea
                id="inv-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  activeTab === "VOLUNTEER"
                    ? "Share which desk interests you (Editorial, Outreach, Summit Operations, Design) and your availability..."
                    : activeTab === "COLLABORATION"
                      ? "Describe the proposed collaboration, dates, and institutional contact details..."
                      : "Share your academic interests, writing or debating background, and why you wish to join KYDS..."
                }
                className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
              />
            </div>

            {status === "error" && (
              <p role="alert" className="text-sm font-medium text-[#8B4230]">
                {feedback}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center rounded-sm bg-[#1C1C1C] px-7 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[#8B4230] disabled:opacity-60 cursor-pointer"
            >
              {status === "loading" ? "Submitting..." : `Submit ${activeConfig.label}`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
