import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSiteContentMap, getTeamMembers, parseJsonSafe } from "@/lib/data";
import { HairlineDivider } from "@/components/KydsMotif";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about KYDS — a youth-led, non-profit intellectual organisation rooted in Kashmir, our founding story, vision, mission, core objectives, and guiding philosophy.",
};

interface ObjectiveItem {
  title: string;
  description: string;
}

export default async function AboutPage() {
  const [contentMap, teamMembers] = await Promise.all([
    getSiteContentMap(),
    getTeamMembers(),
  ]);

  const whoWeAre = contentMap.about_who_we_are;
  const story = contentMap.about_story;
  const vision = contentMap.about_vision;
  const mission = contentMap.about_mission;
  const objectivesMeta = contentMap.about_objectives;
  const philosophy = contentMap.about_philosophy;

  const objectives = parseJsonSafe<ObjectiveItem[]>(objectivesMeta?.metadataJson, []);
  const founders = teamMembers.filter((m) => m.department === "Founders & Core Team");

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 lg:py-20">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B4230]">
          About the Organisation
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.12] text-[#1C1C1C]">
          {whoWeAre?.subtitle || "An Independent Youth-Led Intellectual Institution"}
        </h1>
        <p className="text-lg leading-relaxed text-[#57534E]">
          {whoWeAre?.body}
        </p>
      </div>

      {/* Landscape Feature Frame */}
      <figure className="mt-10 border border-[#E4DFD5] bg-[#F3F0E8] p-2.5">
        <div className="aspect-[21/9] overflow-hidden">
          <img
            src="/images/kashmir-valley-dawn.jpg"
            alt="Quiet autumn dawn over Kashmir valley waters and chinar trees"
            className="h-full w-full object-cover"
          />
        </div>
        <figcaption className="pt-2.5 px-1 text-[11px] uppercase tracking-[0.14em] text-[#57534E]">
          Rooted in Kashmir • Dedicated to thoughtful inquiry, dialogue, and literary preservation
        </figcaption>
      </figure>

      {/* Our Story + Vision & Mission */}
      <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B4230]">
            {story?.title || "Our Story"}
          </p>
          <h2 className="font-serif text-3xl font-medium text-[#1C1C1C]">
            {story?.subtitle || "Bridging the Gap Between Potential and Institutional Space"}
          </h2>
          <p className="text-base leading-relaxed text-[#3D3A36]">
            {story?.body}
          </p>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-sm border border-[#E4DFD5] bg-[#F3F0E8] p-6 space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2F4838]">
              {vision?.title || "Vision"}
            </h3>
            <p className="font-serif text-xl leading-relaxed text-[#1C1C1C]">
              {vision?.body}
            </p>
          </div>
          <div className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-6 space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B4230]">
              {mission?.title || "Mission"}
            </h3>
            <p className="text-sm leading-relaxed text-[#3D3A36]">
              {mission?.body}
            </p>
          </div>
        </div>
      </div>

      <HairlineDivider label="Core Objectives" />

      {/* 6 Core Objectives */}
      <section className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-serif text-3xl font-medium text-[#1C1C1C]">
            {objectivesMeta?.subtitle || "Six Pillars of KYDS"}
          </h2>
          <p className="text-sm text-[#57534E]">{objectivesMeta?.body}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {objectives.map((obj, idx) => (
            <div
              key={obj.title}
              className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-6 space-y-2.5"
            >
              <span className="font-serif text-sm italic text-[#8B4230]">
                0{idx + 1}
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#1C1C1C]">
                {obj.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#57534E]">
                {obj.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <HairlineDivider label="Institutional Philosophy" />

      {/* Philosophy & Founders Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 rounded-sm border border-[#E4DFD5] bg-[#F3F0E8] p-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B4230]">
            {philosophy?.title || "Our Philosophy"}
          </p>
          <h2 className="font-serif text-2xl font-medium text-[#1C1C1C]">
            {philosophy?.subtitle || "Guiding Principles & Editorial Integrity"}
          </h2>
          <p className="text-sm leading-relaxed text-[#3D3A36]">
            {philosophy?.body}
          </p>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8B4230]">
                Stewardship
              </p>
              <h2 className="font-serif text-2xl font-medium text-[#1C1C1C]">
                Founders & Core Team
              </h2>
            </div>
            <Link
              href="/team"
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#8B4230] hover:underline"
            >
              Full Team Directory
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-4">
            {founders.map((person) => (
              <div
                key={person.id}
                className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-5 space-y-1.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-[#1C1C1C]">
                    {person.name}
                  </h3>
                  <span className="text-xs text-[#8B4230] font-medium">
                    {person.role}
                  </span>
                </div>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {person.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
