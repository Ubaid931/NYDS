import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Feather } from "lucide-react";
import {
  getInitiatives,
  getPublishedArticles,
  getSiteContentMap,
  parseJsonSafe,
  type HeroMetadata,
} from "@/lib/data";
import { estimateReadingTime, formatEditorialDate } from "@/lib/constants";
import { HairlineDivider } from "@/components/KydsMotif";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [contentMap, initiatives, latestArticles] = await Promise.all([
    getSiteContentMap(),
    getInitiatives(),
    getPublishedArticles({ take: 6 }),
  ]);

  const hero = contentMap.hero;
  const heroMeta = parseJsonSafe<HeroMetadata>(hero?.metadataJson, {
    primaryCtaLabel: "Join the Movement",
    primaryCtaHref: "/get-involved",
    secondaryCtaLabel: "Read the KYDS Journal",
    secondaryCtaHref: "/journal",
  });

  const announcement = contentMap.announcement;
  const announcementMeta = parseJsonSafe<{ linkLabel?: string; linkHref?: string }>(
    announcement?.metadataJson,
    { linkLabel: "Submit a Manuscript", linkHref: "/journal/submit" }
  );

  const vision = contentMap.about_vision;
  const mission = contentMap.about_mission;
  const featuredInitiatives = initiatives.filter((i) => i.featured).slice(0, 2);
  const leadInitiatives =
    featuredInitiatives.length > 0 ? featuredInitiatives : initiatives.slice(0, 2);

  return (
    <div>
      {/* Institutional Announcement Strip */}
      {announcement && (
        <div className="border-b border-[#E4DFD5] bg-[#F3F0E8]">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <p className="text-[#3D3A36]">
              <span className="font-semibold uppercase tracking-[0.14em] text-[#8B4230] mr-2">
                Notice:
              </span>
              {announcement.body}
            </p>
            {announcementMeta.linkHref && (
              <Link
                href={announcementMeta.linkHref}
                className="inline-flex items-center gap-1 font-medium text-[#8B4230] hover:underline shrink-0"
              >
                {announcementMeta.linkLabel || "Learn more"}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Editorial Hero Section */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B4230]">
              {hero?.subtitle || "Kashmir Youth Development Summit (KYDS)"}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-medium leading-[1.1] text-[#1C1C1C]">
              {hero?.title ||
                "Cultivating Critical Inquiry, Leadership & Literary Voice Among Kashmiri Youth"}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#57534E] max-w-2xl">
              {hero?.body ||
                "KYDS is a youth-led, non-profit intellectual organisation rooted in Kashmir—dedicated to rigorous dialogue, civic diplomacy, original research, and enduring literary expression."}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={heroMeta.primaryCtaHref}
                className="inline-flex items-center gap-2 rounded-sm bg-[#1C1C1C] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[#8B4230]"
              >
                {heroMeta.primaryCtaLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={heroMeta.secondaryCtaHref}
                className="inline-flex items-center gap-2 rounded-sm border border-[#1C1C1C]/30 px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#1C1C1C] transition-colors hover:border-[#1C1C1C] hover:bg-[#F3F0E8]"
              >
                {heroMeta.secondaryCtaLabel}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="border border-[#E4DFD5] bg-[#F3F0E8] p-2.5">
              <div className="overflow-hidden aspect-[4/3]">
                <img
                  src="/images/hero-kashmir-archive.jpg"
                  alt="Walnut study room overlooking autumn chinar trees in Kashmir"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="pt-2.5 px-1 text-[11px] uppercase tracking-[0.14em] text-[#57534E] flex justify-between">
                <span>Srinagar • Institutional Archive</span>
                <span>Est. Youth Initiative</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Organisation Overview: Vision & Mission */}
      <section className="border-y border-[#E4DFD5] bg-[#F3F0E8]/70">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B4230] mb-2">
                The Institution
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1C1C]">
                An Organisation First, Built for Continuity
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8B4230] hover:underline"
            >
              Read our full story & philosophy
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#2F4838]">
                <Compass className="w-4 h-4" />
                <span>{vision?.title || "Our Vision"}</span>
              </div>
              <p className="font-serif text-xl leading-relaxed text-[#1C1C1C]">
                {vision?.body}
              </p>
            </div>
            <div className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#8B4230]">
                <Feather className="w-4 h-4" />
                <span>{mission?.title || "Our Mission"}</span>
              </div>
              <p className="text-base leading-relaxed text-[#3D3A36]">
                {mission?.body}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Initiatives */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B4230] mb-2">
              Programmes & Platforms
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1C1C]">
              Featured Initiatives
            </h2>
          </div>
          <Link
            href="/initiatives"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8B4230] hover:underline"
          >
            Explore all initiatives
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {leadInitiatives.map((init) => (
            <article
              key={init.id}
              className="group flex flex-col justify-between rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] overflow-hidden transition-colors hover:border-[#8B4230]/50"
            >
              <div>
                {init.coverImage && (
                  <div className="aspect-[16/9] overflow-hidden border-b border-[#E4DFD5] bg-[#F3F0E8]">
                    <img
                      src={init.coverImage}
                      alt={init.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                )}
                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.16em]">
                    <span className="text-[#8B4230] font-semibold">
                      {init.status === "UPCOMING" ? "Upcoming Programme" : "Core Initiative"}
                    </span>
                    {init.registrationOpen && (
                      <span className="rounded-sm bg-[#2F4838]/10 px-2 py-0.5 text-[#2F4838] font-medium">
                        Registration Open
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1C1C1C]">
                    <Link href={`/initiatives/${init.slug}`} className="hover:text-[#8B4230]">
                      {init.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-[#57534E]">
                    {init.summary}
                  </p>
                </div>
              </div>
              <div className="px-6 sm:px-7 pb-6 pt-2 flex items-center justify-between border-t border-[#E4DFD5]/60 text-xs text-[#57534E]">
                <span>{init.eventDate || "Ongoing Programme"}</span>
                <Link
                  href={`/initiatives/${init.slug}`}
                  className="inline-flex items-center gap-1 font-medium text-[#1C1C1C] group-hover:text-[#8B4230]"
                >
                  View Profile
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <HairlineDivider label="KYDS Journal & Publications" />

        {/* Latest Journal Publications */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8B4230] mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Flagship Digital Journal</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1C1C]">
              Latest from the KYDS Journal
            </h2>
          </div>
          <Link
            href="/journal"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8B4230] hover:underline"
          >
            Browse all sections
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {latestArticles.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between border-b border-[#E4DFD5] pb-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em]">
                  <span className="font-semibold text-[#8B4230]">
                    {article.category}
                  </span>
                  <span className="text-[#57534E]">
                    {estimateReadingTime(article.content)} min read
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-medium leading-snug text-[#1C1C1C]">
                  <Link
                    href={`/journal/${article.slug}`}
                    className="hover:text-[#8B4230] transition-colors"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-[#57534E] line-clamp-3">
                  {article.summary}
                </p>
              </div>
              <div className="pt-4 mt-4 flex items-center justify-between text-xs text-[#57534E]">
                <span className="font-medium text-[#1C1C1C]">
                  {article.authorName}
                </span>
                <span>{formatEditorialDate(article.publishedAt || article.createdAt)}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Institutional Call to Action */}
      <section className="border-t border-[#E4DFD5] bg-[#1C1C1C] text-[#FAF9F6]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D7A89A]">
              Contribute & Participate
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-tight">
              Help shape a thoughtful intellectual community in Kashmir.
            </h2>
            <p className="text-sm sm:text-base text-[#D6D3CD] leading-relaxed">
              Apply for membership, volunteer with our programmes, propose an institutional collaboration, or submit your writing to our editorial review desk.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/get-involved"
              className="rounded-sm bg-[#FAF9F6] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#1C1C1C] transition-colors hover:bg-[#D7A89A]"
            >
              Get Involved
            </Link>
            <Link
              href="/journal/submit"
              className="rounded-sm border border-[#FAF9F6]/35 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6] transition-colors hover:bg-[#FAF9F6]/10"
            >
              Submit an Article
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
