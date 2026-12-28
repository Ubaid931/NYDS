"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import {
  JOURNAL_CATEGORIES,
  estimateReadingTime,
  formatEditorialDate,
} from "@/lib/constants";

export interface PublicArticleItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  summary: string;
  content: string;
  category: string;
  authorName: string;
  coverImage: string | null;
  publishedAt: string | Date | null;
  createdAt: string | Date;
}

export function JournalCatalog({
  initialArticles,
  initialCategory = "All",
}: {
  initialArticles: PublicArticleItem[];
  initialCategory?: string;
}) {
  const [articles, setArticles] = useState<PublicArticleItem[]>(initialArticles);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (query.trim()) params.set("q", query.trim());
        if (category && category !== "All") params.set("category", category);

        const res = await fetch(`/api/articles?${params.toString()}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = await res.json();
          setArticles(data.articles || []);
        }
      } catch {
        // Ignore aborted fetch
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, category]);

  const categories = ["All", ...JOURNAL_CATEGORIES];

  return (
    <div className="space-y-10">
      {/* Search & Filter Controls */}
      <div className="space-y-5 border-y border-[#E4DFD5] py-6">
        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-[#57534E] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <label htmlFor="journal-search" className="sr-only">
            Search articles by title, author, or topic
          </label>
          <input
            id="journal-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search essays, authors, or topics..."
            className="w-full rounded-sm border border-[#D4CFC4] bg-[#FAF9F6] pl-10 pr-10 py-2.5 text-sm text-[#1C1C1C] placeholder:text-[#78716C] focus:border-[#8B4230] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#57534E] hover:text-[#1C1C1C]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Journal Sections">
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`rounded-sm px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1C1C1C] text-[#FAF9F6]"
                    : "border border-[#E4DFD5] bg-[#FAF9F6] text-[#3D3A36] hover:border-[#8B4230] hover:text-[#8B4230]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {loading && (
        <p className="text-xs uppercase tracking-[0.14em] text-[#57534E]">
          Updating archive...
        </p>
      )}

      {!loading && articles.length === 0 ? (
        <div className="rounded-sm border border-[#E4DFD5] bg-[#F3F0E8] p-10 text-center space-y-3">
          <p className="font-serif text-2xl text-[#1C1C1C]">
            No published pieces matched your filter.
          </p>
          <p className="text-sm text-[#57534E]">
            Try clearing your search query or switching to All sections.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="inline-flex rounded-sm border border-[#1C1C1C] px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#FAF9F6] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col justify-between border-b border-[#E4DFD5] pb-7"
            >
              <div className="space-y-3.5">
                {article.coverImage && (
                  <Link
                    href={`/journal/${article.slug}`}
                    className="block aspect-[16/10] overflow-hidden border border-[#E4DFD5] bg-[#F3F0E8]"
                  >
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </Link>
                )}
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em]">
                  <span className="font-semibold text-[#8B4230]">
                    {article.category}
                  </span>
                  <span className="text-[#57534E]">
                    {estimateReadingTime(article.content)} min read
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-medium leading-snug text-[#1C1C1C]">
                  <Link
                    href={`/journal/${article.slug}`}
                    className="hover:text-[#8B4230] transition-colors"
                  >
                    {article.title}
                  </Link>
                </h2>
                {article.subtitle && (
                  <p className="font-serif italic text-sm text-[#57534E]">
                    {article.subtitle}
                  </p>
                )}
                <p className="text-sm leading-relaxed text-[#57534E] line-clamp-3">
                  {article.summary}
                </p>
              </div>
              <div className="pt-4 mt-5 flex items-center justify-between text-xs text-[#57534E]">
                <span className="font-medium text-[#1C1C1C]">
                  {article.authorName}
                </span>
                <span>
                  {formatEditorialDate(article.publishedAt || article.createdAt)}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
