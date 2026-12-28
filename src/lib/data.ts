import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export interface ContactDetailsData {
  email: string;
  editorialEmail: string;
  location: string;
  instagram: string;
  linkedin: string;
}

export interface HeroMetadata {
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export function publicArticleWhere(extra?: Prisma.ArticleWhereInput): Prisma.ArticleWhereInput {
  const now = new Date();
  return {
    AND: [
      {
        OR: [
          { status: "PUBLISHED" },
          {
            AND: [{ status: "SCHEDULED" }, { scheduledAt: { lte: now } }],
          },
        ],
      },
      ...(extra ? [extra] : []),
    ],
  };
}

export async function getSiteContentMap() {
  const rows = await prisma.siteContent.findMany();
  const map: Record<string, (typeof rows)[number]> = {};
  for (const row of rows) {
    map[row.key] = row;
  }
  return map;
}

export function parseJsonSafe<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function getPublishedArticles(options?: {
  category?: string;
  query?: string;
  take?: number;
}) {
  const conditions: Prisma.ArticleWhereInput[] = [];

  if (options?.category && options.category !== "All") {
    conditions.push({ category: options.category });
  }

  if (options?.query && options.query.trim()) {
    const q = options.query.trim();
    conditions.push({
      OR: [
        { title: { contains: q } },
        { subtitle: { contains: q } },
        { summary: { contains: q } },
        { authorName: { contains: q } },
        { category: { contains: q } },
      ],
    });
  }

  return prisma.article.findMany({
    where: publicArticleWhere(conditions.length > 0 ? { AND: conditions } : undefined),
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    take: options?.take,
  });
}

export async function getPublishedArticleBySlug(slug: string) {
  return prisma.article.findFirst({
    where: publicArticleWhere({ slug }),
  });
}

export async function getRelatedArticles(articleId: string, category: string) {
  const sameCategory = await prisma.article.findMany({
    where: publicArticleWhere({
      id: { not: articleId },
      category,
    }),
    orderBy: [{ publishedAt: "desc" }],
    take: 3,
  });

  if (sameCategory.length >= 2) return sameCategory;

  const others = await prisma.article.findMany({
    where: publicArticleWhere({
      id: { notIn: [articleId, ...sameCategory.map((a) => a.id)] },
    }),
    orderBy: [{ publishedAt: "desc" }],
    take: 3 - sameCategory.length,
  });

  return [...sameCategory, ...others];
}

export async function getInitiatives() {
  return prisma.initiative.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
  });
}

export async function getInitiativeBySlug(slug: string) {
  return prisma.initiative.findUnique({
    where: { slug },
  });
}

export async function getTeamMembers() {
  return prisma.teamMember.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
  });
}
