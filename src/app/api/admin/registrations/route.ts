import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";

function escapeCsv(val: string | null | undefined): string {
  const s = (val ?? "").replace(/"/g, '""');
  return `"${s}"`;
}

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const initiativeId = searchParams.get("initiativeId") || undefined;
  const format = searchParams.get("format");

  const registrations = await prisma.eventRegistration.findMany({
    where: initiativeId ? { initiativeId } : undefined,
    include: { initiative: { select: { title: true, slug: true } } },
    orderBy: [{ createdAt: "desc" }],
  });

  if (format === "csv") {
    const header = [
      "Reference Code",
      "Initiative",
      "Full Name",
      "Email",
      "Phone",
      "Institution",
      "Notes",
      "Status",
      "Registered At",
    ].join(",");

    const rows = registrations.map((r) =>
      [
        escapeCsv(r.referenceCode),
        escapeCsv(r.initiative.title),
        escapeCsv(r.fullName),
        escapeCsv(r.email),
        escapeCsv(r.phone),
        escapeCsv(r.institution),
        escapeCsv(r.notes),
        escapeCsv(r.status),
        escapeCsv(r.createdAt.toISOString()),
      ].join(",")
    );

    const csv = [header, ...rows].join("\n");
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="kyds-event-registrations.csv"',
      },
    });
  }

  return NextResponse.json({ registrations });
}
