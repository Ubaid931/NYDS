import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { siteContentUpdateSchema } from "@/lib/validations";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const contents = await prisma.siteContent.findMany({
    orderBy: [{ key: "asc" }],
  });
  return NextResponse.json({ contents });
}

export async function PATCH(request: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await request.json();
    const parsed = siteContentUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid content payload." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const content = await prisma.siteContent.upsert({
      where: { key: d.key },
      update: {
        title: d.title,
        subtitle: d.subtitle || null,
        body: d.body,
        ...(d.metadataJson !== undefined && { metadataJson: d.metadataJson }),
      },
      create: {
        key: d.key,
        title: d.title,
        subtitle: d.subtitle || null,
        body: d.body,
        metadataJson: d.metadataJson || null,
      },
    });
    return NextResponse.json({ content });
  } catch {
    return NextResponse.json({ error: "Failed to save site content." }, { status: 500 });
  }
}
