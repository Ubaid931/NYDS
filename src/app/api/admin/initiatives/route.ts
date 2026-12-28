import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { initiativeUpsertSchema } from "@/lib/validations";
import { slugify } from "@/lib/constants";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const initiatives = await prisma.initiative.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    include: { _count: { select: { registrations: true } } },
  });
  return NextResponse.json({ initiatives });
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    const parsed = initiativeUpsertSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid initiative data." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    let slug = slugify(d.slug || d.title) || `initiative-${Date.now()}`;
    const conflict = await prisma.initiative.findUnique({ where: { slug } });
    if (conflict) slug = `${slug}-${Date.now().toString().slice(-4)}`;

    const initiative = await prisma.initiative.create({
      data: {
        title: d.title,
        slug,
        summary: d.summary,
        fullContent: d.fullContent,
        format: d.format || null,
        participationDetails: d.participationDetails || null,
        status: d.status,
        registrationOpen: d.registrationOpen,
        eventDate: d.eventDate || null,
        venue: d.venue || null,
        coverImage: d.coverImage || null,
        featured: d.featured,
        displayOrder: d.displayOrder,
      },
    });
    return NextResponse.json({ initiative }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create initiative." }, { status: 500 });
  }
}
