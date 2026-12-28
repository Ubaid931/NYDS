"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

export function ShareButtons({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);

  function getUrl() {
    if (typeof window !== "undefined") {
      return `${window.location.origin}/journal/${slug}`;
    }
    return `/journal/${slug}`;
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(getUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  }

  const encodedTitle = encodeURIComponent(title);
  const url = typeof window !== "undefined" ? encodeURIComponent(getUrl()) : encodeURIComponent(`/journal/${slug}`);

  return (
    <div className="flex flex-wrap items-center gap-2.5 text-xs">
      <span className="inline-flex items-center gap-1.5 text-[#57534E] uppercase tracking-[0.14em] font-semibold mr-1">
        <Share2 className="w-3.5 h-3.5" />
        Share
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] px-3 py-1.5 font-medium text-[#1C1C1C] hover:border-[#8B4230] cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#2F4838]" />
            Copied Link
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            Copy Link
          </>
        )}
      </button>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] px-3 py-1.5 font-medium text-[#1C1C1C] hover:border-[#8B4230]"
      >
        LinkedIn
      </a>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${url}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] px-3 py-1.5 font-medium text-[#1C1C1C] hover:border-[#8B4230]"
      >
        X
      </a>
      <a
        href={`https://wa.me/?text=${encodedTitle}%20${url}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] px-3 py-1.5 font-medium text-[#1C1C1C] hover:border-[#8B4230]"
      >
        WhatsApp
      </a>
    </div>
  );
}
