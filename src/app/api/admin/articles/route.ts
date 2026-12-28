import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { articleUpsertSchema } from "@/lib/validations";
import { slugify } from "@/lib/constants";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const articles = await prisma.article.findMany({
    orderBy: [{ updatedAt: "desc" }],
  });
  return NextResponse.json({ articles });
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    const parsed = articleUpsertSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid article fields." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    let baseSlug = slugify(d.slug || d.title) || `article-${Date.now()}`;
    const existing = await prisma.article.findUnique({ where: { slug: baseSlug } });
    if (existing) {
      baseSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
    }

    const scheduledAt =
      d.status === "SCHEDULED" && d.scheduledAt ? new Date(d.scheduledAt) : null;
    const publishedAt =
      d.status === "PUBLISHED"
        ? new Date()
        : d.status === "SCHEDULED" && scheduledAt
          ? scheduledAt
          : null;

    const article = await prisma.article.create({
      data: {
        title: d.title,
        subtitle: d.subtitle || null,
        slug: baseSlug,
        summary: d.summary,
        content: d.content,
        category: d.category,
        authorName: d.authorName,
        authorBio: d.authorBio || null,
        coverImage: d.coverImage || null,
        imageCredit: d.imageCredit || null,
        status: d.status,
        scheduledAt,
        publishedAt,
        editorialNote: d.editorialNote || null,
      },
    });

    return NextResponse.json({ article }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create article." }, { status: 500 });
  }
}
