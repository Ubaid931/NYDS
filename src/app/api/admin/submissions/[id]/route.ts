import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { submissionReviewSchema } from "@/lib/validations";
import { slugify } from "@/lib/constants";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const existing = await prisma.articleSubmission.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Submission not found." }, { status: 404 });
  }

  try {
    const body = await request.json();
    const parsed = submissionReviewSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid review payload." },
        { status: 400 }
      );
    }

    const { status, editorialNotes, promoteToStatus } = parsed.data;
    let promotedArticle = null;

    if (promoteToStatus) {
      if (existing.promotedArticleId) {
        promotedArticle = await prisma.article.update({
          where: { id: existing.promotedArticleId },
          data: {
            status: promoteToStatus,
            publishedAt: promoteToStatus === "PUBLISHED" ? new Date() : null,
          },
        });
      } else {
        let slug = slugify(existing.title) || `submission-${Date.now()}`;
        const conflict = await prisma.article.findUnique({ where: { slug } });
        if (conflict) {
          slug = `${slug}-${Date.now().toString().slice(-4)}`;
        }
        promotedArticle = await prisma.article.create({
          data: {
            title: existing.title,
            subtitle: existing.subtitle,
            slug,
            summary: existing.summary,
            content: existing.content,
            category: existing.category,
            authorName: existing.authorName,
            authorBio: existing.authorBio,
            status: promoteToStatus,
            publishedAt: promoteToStatus === "PUBLISHED" ? new Date() : null,
            editorialNote: `Promoted from submission ${existing.referenceCode}.`,
          },
        });
      }
    }

    const updatedSubmission = await prisma.articleSubmission.update({
      where: { id },
      data: {
        status: promoteToStatus ? "APPROVED" : status,
        ...(editorialNotes !== undefined && { editorialNotes: editorialNotes || null }),
        ...(promotedArticle && { promotedArticleId: promotedArticle.id }),
      },
    });

    return NextResponse.json({
      submission: updatedSubmission,
      promotedArticle,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to update submission." },
      { status: 500 }
    );
  }
}
