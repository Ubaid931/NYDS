import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { articleSubmissionSchema } from "@/lib/validations";
import { checkRateLimit, getClientIp, isHoneypotFilled } from "@/lib/security";
import { generateReferenceCode } from "@/lib/constants";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(ip, "journal-submit", 8, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many submissions from this connection. Please try again shortly." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    if (isHoneypotFilled(body?.website)) {
      return NextResponse.json({ referenceCode: "SUB-ACCEPTED", status: "PENDING" });
    }

    const parsed = articleSubmissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please complete all required fields." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    let referenceCode = generateReferenceCode("SUB");
    const existing = await prisma.articleSubmission.findUnique({
      where: { referenceCode },
    });
    if (existing) {
      referenceCode = `${referenceCode}-${Math.floor(10 + Math.random() * 89)}`;
    }

    const created = await prisma.articleSubmission.create({
      data: {
        referenceCode,
        title: data.title,
        subtitle: data.subtitle || null,
        authorName: data.authorName,
        authorEmail: data.authorEmail,
        authorBio: data.authorBio || null,
        category: data.category,
        summary: data.summary,
        content: data.content,
        attachmentUrl: data.attachmentUrl || null,
        consentAccepted: true,
        status: "PENDING",
      },
      select: {
        id: true,
        referenceCode: true,
        status: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        message:
          "Your manuscript has been received into the KYDS Editorial Review Queue. Submission does not guarantee publication; our editors will reach out after review.",
        submission: created,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to submit your manuscript right now." },
      { status: 500 }
    );
  }
}
