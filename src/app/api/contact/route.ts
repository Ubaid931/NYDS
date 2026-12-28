import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactCreateSchema } from "@/lib/validations";
import { checkRateLimit, getClientIp, isHoneypotFilled } from "@/lib/security";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(ip, "contact", 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many messages sent. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    if (isHoneypotFilled(body?.website)) {
      return NextResponse.json({ message: "Message received." }, { status: 201 });
    }

    const parsed = contactCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const created = await prisma.contactMessage.create({
      data: {
        name: d.name,
        email: d.email,
        enquiryType: d.enquiryType,
        subject: d.subject,
        message: d.message,
        isRead: false,
      },
      select: { id: true, enquiryType: true, createdAt: true },
    });

    return NextResponse.json(
      {
        message: "Thank you for writing to KYDS. Your message has been routed to our team.",
        contactMessage: created,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to send your message right now." },
      { status: 500 }
    );
  }
}
