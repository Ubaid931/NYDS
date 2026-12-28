"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export function UnsubscribeClient({ token }: { token: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleConfirm() {
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/newsletter/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to unsubscribe.");
        return;
      }
      setStatus("done");
      setMessage(data.message);
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  if (!token) {
    return (
      <div className="rounded-sm border border-[#E4DFD5] bg-[#F3F0E8] p-8 space-y-3">
        <h1 className="font-serif text-3xl font-medium text-[#1C1C1C]">
          Unsubscribe Link Incomplete
        </h1>
        <p className="text-sm text-[#57534E]">
          Please use the unsubscribe link included in your KYDS Dispatch email, or contact us directly at{" "}
          <Link href="/contact" className="underline text-[#8B4230]">
            our Contact page
          </Link>
          .
        </p>
      </div>
    );
  }

  if (status === "done") {
    return (
      <div className="rounded-sm border border-[#2F4838]/30 bg-[#F3F0E8] p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#2F4838] mt-0.5 shrink-0" />
          <div className="space-y-1.5">
            <h1 className="font-serif text-3xl font-medium text-[#1C1C1C]">
              Unsubscribed
            </h1>
            <p className="text-sm text-[#3D3A36]">{message}</p>
          </div>
        </div>
        <Link
          href="/"
          className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#8B4230] underline underline-offset-4"
        >
          Return to KYDS Home
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-sm border border-[#E4DFD5] bg-[#F3F0E8] p-8 space-y-5">
      <h1 className="font-serif text-3xl font-medium text-[#1C1C1C]">
        Unsubscribe from KYDS Dispatch
      </h1>
      <p className="text-sm text-[#57534E] leading-relaxed">
        Click below to confirm removing your email address from future KYDS newsletter updates.
      </p>
      {status === "error" && (
        <p role="alert" className="text-sm font-medium text-[#8B4230]">
          {message}
        </p>
      )}
      <button
        type="button"
        onClick={handleConfirm}
        disabled={status === "loading"}
        className="rounded-sm bg-[#1C1C1C] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] hover:bg-[#8B4230] disabled:opacity-60 cursor-pointer"
      >
        {status === "loading" ? "Updating..." : "Confirm Unsubscribe"}
      </button>
    </div>
  );
}
