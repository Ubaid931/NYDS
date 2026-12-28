"use client";

import { useState } from "react";
import { CheckCircle2, Calendar, MapPin } from "lucide-react";

interface InitiativeOption {
  id: string;
  title: string;
  eventDate?: string | null;
  venue?: string | null;
}

export function EventRegistrationForm({
  initiative,
  availableInitiatives,
}: {
  initiative?: InitiativeOption;
  availableInitiatives?: InitiativeOption[];
}) {
  const [selectedId, setSelectedId] = useState(
    initiative?.id || availableInitiatives?.[0]?.id || ""
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [institution, setInstitution] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmation, setConfirmation] = useState<{
    referenceCode: string;
    initiativeTitle: string;
    message: string;
  } | null>(null);

  const activeChoice =
    initiative || availableInitiatives?.find((i) => i.id === selectedId);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/events/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          initiativeId: initiative?.id || selectedId,
          fullName,
          email,
          phone,
          institution,
          notes,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Registration failed.");
        return;
      }

      setStatus("success");
      setConfirmation({
        referenceCode: data.registration.referenceCode,
        initiativeTitle: data.initiativeTitle,
        message: data.message,
      });
      setFullName("");
      setEmail("");
      setPhone("");
      setInstitution("");
      setNotes("");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  }

  if (status === "success" && confirmation) {
    return (
      <div className="rounded-sm border border-[#2F4838]/30 bg-[#F3F0E8] p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#2F4838] shrink-0 mt-0.5" />
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2F4838]">
              Registration Confirmed
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[#1C1C1C]">
              {confirmation.initiativeTitle}
            </h3>
            <p className="text-sm text-[#3D3A36] leading-relaxed">
              {confirmation.message}
            </p>
            <div className="inline-block rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] px-4 py-2 mt-2">
              <span className="text-xs uppercase tracking-[0.12em] text-[#57534E] block">
                Reference Code
              </span>
              <span className="font-mono text-base font-semibold text-[#1C1C1C]">
                {confirmation.referenceCode}
              </span>
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setConfirmation(null);
          }}
          className="text-xs font-medium uppercase tracking-[0.12em] text-[#8B4230] underline underline-offset-4 cursor-pointer"
        >
          Register another participant
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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

      {!initiative && availableInitiatives && availableInitiatives.length > 0 && (
        <div>
          <label
            htmlFor="reg-initiative"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
          >
            Select Programme / Event *
          </label>
          <select
            id="reg-initiative"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            required
            className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
          >
            {availableInitiatives.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
      )}

      {activeChoice && (activeChoice.eventDate || activeChoice.venue) && (
        <div className="flex flex-wrap gap-4 rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] px-4 py-3 text-xs text-[#57534E]">
          {activeChoice.eventDate && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#8B4230]" />
              {activeChoice.eventDate}
            </span>
          )}
          {activeChoice.venue && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#8B4230]" />
              {activeChoice.venue}
            </span>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="reg-name"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="reg-name"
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
            htmlFor="reg-email"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="reg-email"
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
            htmlFor="reg-phone"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
          >
            Phone / WhatsApp
          </label>
          <input
            id="reg-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="reg-institution"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
          >
            University / Institution
          </label>
          <input
            id="reg-institution"
            type="text"
            value={institution}
            onChange={(e) => setInstitution(e.target.value)}
            placeholder="College, university, or city"
            className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="reg-notes"
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-1.5"
        >
          Preferred Committee, Track, or Topic Proposal
        </label>
        <textarea
          id="reg-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Briefly share your preferred committee/session or a short note on why you wish to participate..."
          className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1C1C] focus:border-[#8B4230] focus:outline-none"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-[#8B4230] font-medium">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center rounded-sm bg-[#1C1C1C] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[#8B4230] disabled:opacity-60 cursor-pointer"
      >
        {status === "loading" ? "Submitting Registration..." : "Confirm Registration"}
      </button>
    </form>
  );
}
