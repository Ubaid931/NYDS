import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { teamMemberSchema } from "@/lib/validations";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const members = await prisma.teamMember.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json({ members });
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    const parsed = teamMemberSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid team member data." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const member = await prisma.teamMember.create({
      data: {
        name: d.name,
        role: d.role,
        department: d.department,
        bio: d.bio,
        photoUrl: d.photoUrl || null,
        displayOrder: d.displayOrder,
      },
    });
    return NextResponse.json({ member }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to add team member." }, { status: 500 });
  }
}
