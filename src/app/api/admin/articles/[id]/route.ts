import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { articleUpsertSchema } from "@/lib/validations";
import { slugify } from "@/lib/constants";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const existing = await prisma.article.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }

  try {
    const body = await request.json();
    const parsed = articleUpsertSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const nextStatus = d.status ?? existing.status;

    let nextSlug = existing.slug;
    if (d.slug && slugify(d.slug) && slugify(d.slug) !== existing.slug) {
      const candidate = slugify(d.slug);
      const conflict = await prisma.article.findFirst({
        where: { slug: candidate, id: { not: id } },
      });
      nextSlug = conflict ? `${candidate}-${Date.now().toString().slice(-4)}` : candidate;
    }

    let scheduledAt = existing.scheduledAt;
    if (d.scheduledAt !== undefined) {
      scheduledAt = d.scheduledAt ? new Date(d.scheduledAt) : null;
    }

    let publishedAt = existing.publishedAt;
    if (nextStatus === "PUBLISHED" && !publishedAt) {
      publishedAt = new Date();
    } else if (nextStatus === "SCHEDULED" && scheduledAt) {
      publishedAt = scheduledAt;
    }

    const article = await prisma.article.update({
      where: { id },
      data: {
        ...(d.title !== undefined && { title: d.title }),
        ...(d.subtitle !== undefined && { subtitle: d.subtitle || null }),
        slug: nextSlug,
        ...(d.summary !== undefined && { summary: d.summary }),
        ...(d.content !== undefined && { content: d.content }),
        ...(d.category !== undefined && { category: d.category }),
        ...(d.authorName !== undefined && { authorName: d.authorName }),
        ...(d.authorBio !== undefined && { authorBio: d.authorBio || null }),
        ...(d.coverImage !== undefined && { coverImage: d.coverImage || null }),
        ...(d.imageCredit !== undefined && { imageCredit: d.imageCredit || null }),
        status: nextStatus,
        scheduledAt,
        publishedAt,
        ...(d.editorialNote !== undefined && { editorialNote: d.editorialNote || null }),
      },
    });

    return NextResponse.json({ article });
  } catch {
    return NextResponse.json({ error: "Failed to update article." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  await prisma.article.delete({ where: { id } }).catch(() => null);
  return NextResponse.json({ ok: true });
}
