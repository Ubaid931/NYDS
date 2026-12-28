import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { initiativeUpsertSchema } from "@/lib/validations";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  try {
    const body = await request.json();
    const parsed = initiativeUpsertSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const initiative = await prisma.initiative.update({
      where: { id },
      data: {
        ...(d.title !== undefined && { title: d.title }),
        ...(d.summary !== undefined && { summary: d.summary }),
        ...(d.fullContent !== undefined && { fullContent: d.fullContent }),
        ...(d.format !== undefined && { format: d.format || null }),
        ...(d.participationDetails !== undefined && {
          participationDetails: d.participationDetails || null,
        }),
        ...(d.status !== undefined && { status: d.status }),
        ...(d.registrationOpen !== undefined && { registrationOpen: d.registrationOpen }),
        ...(d.eventDate !== undefined && { eventDate: d.eventDate || null }),
        ...(d.venue !== undefined && { venue: d.venue || null }),
        ...(d.coverImage !== undefined && { coverImage: d.coverImage || null }),
        ...(d.featured !== undefined && { featured: d.featured }),
        ...(d.displayOrder !== undefined && { displayOrder: d.displayOrder }),
      },
    });
    return NextResponse.json({ initiative });
  } catch {
    return NextResponse.json({ error: "Failed to update initiative." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  await prisma.initiative.delete({ where: { id } }).catch(() => null);
  return NextResponse.json({ ok: true });
}
