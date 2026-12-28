import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Feather } from "lucide-react";
import { getPublishedArticles } from "@/lib/data";
import { JournalCatalog } from "@/components/JournalCatalog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "KYDS Journal & Publications",
  description:
    "A dedicated digital journal for essays, perspectives, literature, Kashmiri society and culture, student research, and youth voices.",
};

export default async function JournalPage() {
  const articles = await getPublishedArticles();

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
        <div className="lg:col-span-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B4230]">
            KYDS Digital Publication
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.12] text-[#1C1C1C]">
            The KYDS Journal
          </h1>
          <p className="text-lg leading-relaxed text-[#57534E] max-w-2xl">
            An independent platform for thoughtful writing, literary expression, empirical inquiry, and cultural discourse emerging from Kashmir and its wider intellectual community.
          </p>
        </div>

        <div className="lg:col-span-4 lg:text-right">
          <Link
            href="/journal/submit"
            className="inline-flex items-center gap-2 rounded-sm bg-[#1C1C1C] px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[#8B4230]"
          >
            <Feather className="w-3.5 h-3.5" />
            Submit a Manuscript
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <JournalCatalog initialArticles={articles} />

      {/* Editorial Standards Strip */}
      <section className="mt-16 rounded-sm border border-[#E4DFD5] bg-[#F3F0E8] p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B4230]">
            Editorial Standards
          </p>
          <h2 className="font-serif text-2xl font-medium text-[#1C1C1C]">
            Peer Review, Verification & Literary Care
          </h2>
          <p className="text-sm leading-relaxed text-[#57534E]">
            Every manuscript submitted to the KYDS Journal enters a private editorial review queue. We separate verified fact from reasoned opinion, enforce strict anti-plagiarism citation standards, and maintain a transparent correction desk.
          </p>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <Link
            href="/journal/submit"
            className="inline-flex items-center gap-2 rounded-sm border border-[#1C1C1C] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#FAF9F6] transition-colors"
          >
            Guidelines & Submission
          </Link>
        </div>
      </section>
    </div>
  );
}
