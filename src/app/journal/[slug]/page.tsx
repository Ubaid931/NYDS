import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPublishedArticleBySlug, getRelatedArticles } from "@/lib/data";
import { estimateReadingTime, formatEditorialDate } from "@/lib/constants";
import { EditorialProse } from "@/components/EditorialProse";
import { ReadingProgressBar } from "@/components/ReadingProgressBar";
import { ShareButtons } from "@/components/ShareButtons";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: "article",
      authors: [article.authorName],
    },
  };
}

export default async function ArticleReaderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);
  if (!article) notFound();

  const related = await getRelatedArticles(article.id, article.category);
  const readingMinutes = estimateReadingTime(article.content);

  return (
    <>
      <ReadingProgressBar />
      <article className="mx-auto max-w-4xl px-5 sm:px-8 py-12 lg:py-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/journal"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E] hover:text-[#8B4230]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to KYDS Journal
          </Link>
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B4230]">
            {article.category}
          </span>
        </div>

        <header className="space-y-5 border-b border-[#E4DFD5] pb-8">
          <h1 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.12] text-[#1C1C1C]">
            {article.title}
          </h1>
          {article.subtitle && (
            <p className="font-serif italic text-xl sm:text-2xl text-[#57534E] leading-snug">
              {article.subtitle}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#57534E] pt-1">
            <span className="font-semibold text-[#1C1C1C]">
              By {article.authorName}
            </span>
            <span>•</span>
            <span>{formatEditorialDate(article.publishedAt || article.createdAt)}</span>
            <span>•</span>
            <span>{readingMinutes} min read</span>
          </div>
        </header>

        {article.coverImage && (
          <figure className="my-10 border border-[#E4DFD5] bg-[#F3F0E8] p-2">
            <div className="aspect-[16/9] overflow-hidden">
              <img
                src={article.coverImage}
                alt={article.title}
                className="h-full w-full object-cover"
              />
            </div>
            {article.imageCredit && (
              <figcaption className="pt-2 px-1 text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
                {article.imageCredit}
              </figcaption>
            )}
          </figure>
        )}

        <div className="mx-auto max-w-[68ch] my-10">
          <EditorialProse content={article.content} />
        </div>

        {/* Share & Author Bio */}
        <div className="mx-auto max-w-[68ch] space-y-8 border-t border-[#E4DFD5] pt-8">
          <ShareButtons title={article.title} slug={article.slug} />

          {article.authorBio && (
            <div className="rounded-sm border border-[#E4DFD5] bg-[#F3F0E8] p-6 space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B4230]">
                About the Author
              </p>
              <p className="font-serif text-lg font-semibold text-[#1C1C1C]">
                {article.authorName}
              </p>
              <p className="text-sm text-[#57534E] leading-relaxed">
                {article.authorBio}
              </p>
            </div>
          )}

          {/* Editorial & Correction Note */}
          <div className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-5 text-xs leading-relaxed text-[#57534E] space-y-1.5">
            {article.editorialNote && (
              <p className="text-[#3D3A36]">
                <span className="font-semibold uppercase tracking-[0.12em] text-[#1C1C1C] mr-1.5">
                  Editorial Note:
                </span>
                {article.editorialNote}
              </p>
            )}
            <p>
              KYDS maintains strict standards of factual accuracy and attribution. To request a factual correction or submit a response, please{" "}
              <Link href="/contact" className="text-[#8B4230] underline underline-offset-2">
                write to the editorial desk
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#E4DFD5]">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1C1C1C] mb-8">
              Further Reading in the Journal
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <article
                  key={item.id}
                  className="rounded-sm border border-[#E4DFD5] bg-[#FAF9F6] p-5 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B4230]">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-xl font-medium leading-snug text-[#1C1C1C]">
                      <Link
                        href={`/journal/${item.slug}`}
                        className="hover:text-[#8B4230]"
                      >
                        {item.title}
                      </Link>
                    </h3>
                  </div>
                  <p className="text-xs text-[#57534E]">
                    {item.authorName} • {formatEditorialDate(item.publishedAt || item.createdAt)}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
