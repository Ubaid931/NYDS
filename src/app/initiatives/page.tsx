import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { getInitiatives } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Initiatives & Projects",
  description:
    "Explore KYDS initiatives including the Kashmir Youth Development Summit, Zirak Matsar Movement, and upcoming workshops and programmes.",
};

export default async function InitiativesPage() {
  const initiatives = await getInitiatives();

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 lg:py-20">
      <div className="max-w-3xl space-y-4 mb-14">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B4230]">
          Programmes Under KYDS
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.12] text-[#1C1C1C]">
          Initiatives & Projects
        </h1>
        <p className="text-lg leading-relaxed text-[#57534E]">
          Each KYDS initiative operates as a dedicated pillar under our institutional umbrella—uniting youth diplomacy, literary expression, and civic research.
        </p>
      </div>

      <div className="space-y-10">
        {initiatives.map((init) => (
          <article
            key={init.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-6 sm:p-8 items-center"
          >
            {init.coverImage && (
              <div className="lg:col-span-5">
                <div className="aspect-[16/10] overflow-hidden border border-[#E4DFD5] bg-[#F3F0E8]">
                  <img
                    src={init.coverImage}
                    alt={init.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            )}
            <div className={init.coverImage ? "lg:col-span-7 space-y-4" : "lg:col-span-12 space-y-4"}>
              <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.15em]">
                <span className="font-semibold text-[#8B4230]">
                  {init.status}
                </span>
                {init.registrationOpen && (
                  <span className="rounded-sm bg-[#2F4838]/10 px-2.5 py-0.5 font-semibold text-[#2F4838]">
                    Registration Open
                  </span>
                )}
              </div>

              <h2 className="font-serif text-3xl font-medium text-[#1C1C1C]">
                <Link
                  href={`/initiatives/${init.slug}`}
                  className="hover:text-[#8B4230] transition-colors"
                >
                  {init.title}
                </Link>
              </h2>

              <p className="text-base leading-relaxed text-[#57534E]">
                {init.summary}
              </p>

              <div className="flex flex-wrap gap-5 text-xs text-[#57534E] pt-1">
                {init.eventDate && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#8B4230]" />
                    {init.eventDate}
                  </span>
                )}
                {init.venue && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#8B4230]" />
                    {init.venue}
                  </span>
                )}
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href={`/initiatives/${init.slug}`}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#1C1C1C] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[#8B4230]"
                >
                  Explore Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {init.registrationOpen && (
                  <Link
                    href={`/initiatives/${init.slug}#register`}
                    className="inline-flex items-center rounded-sm border border-[#1C1C1C]/30 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#1C1C1C] hover:bg-[#F3F0E8]"
                  >
                    Register Now
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
