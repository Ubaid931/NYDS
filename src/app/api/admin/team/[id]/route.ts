import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { teamMemberSchema } from "@/lib/validations";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  try {
    const body = await request.json();
    const parsed = teamMemberSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const member = await prisma.teamMember.update({
      where: { id },
      data: {
        ...(d.name !== undefined && { name: d.name }),
        ...(d.role !== undefined && { role: d.role }),
        ...(d.department !== undefined && { department: d.department }),
        ...(d.bio !== undefined && { bio: d.bio }),
        ...(d.photoUrl !== undefined && { photoUrl: d.photoUrl || null }),
        ...(d.displayOrder !== undefined && { displayOrder: d.displayOrder }),
      },
    });
    return NextResponse.json({ member });
  } catch {
    return NextResponse.json({ error: "Failed to update team member." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  await prisma.teamMember.delete({ where: { id } }).catch(() => null);
  return NextResponse.json({ ok: true });
}
