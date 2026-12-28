import { NextResponse } from "next/server";
import path from "node:path";
import fs from "node:fs/promises";
import crypto from "node:crypto";
import { put } from "@vercel/blob";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/security";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const MANUSCRIPT_EXTENSIONS = new Set([".pdf", ".doc", ".docx", ".txt", ".md"]);
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // 4 MB (fits Vercel serverless body limit)

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(ip, "upload", 20, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Upload rate limit reached. Please try again shortly." },
      { status: 429 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const kind = String(formData.get("kind") || "manuscript");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase();

    if (kind === "image") {
      const admin = await getSessionUser();
      if (!admin) {
        return NextResponse.json(
          { error: "Editorial login required for image uploads." },
          { status: 401 }
        );
      }
      if (!IMAGE_EXTENSIONS.has(ext)) {
        return NextResponse.json(
          { error: "Only JPG, PNG, and WebP images are permitted." },
          { status: 400 }
        );
      }
    } else if (kind === "manuscript") {
      if (!MANUSCRIPT_EXTENSIONS.has(ext)) {
        return NextResponse.json(
          { error: "Manuscript files must be PDF, DOC, DOCX, TXT, or Markdown (.md)." },
          { status: 400 }
        );
      }
    } else {
      return NextResponse.json({ error: "Invalid upload category." }, { status: 400 });
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: "File must be smaller than 4 MB." },
        { status: 400 }
      );
    }

    const safePrefix = kind === "image" ? "img" : "ms";
    const filename = `${safePrefix}-${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
    const bytes = new Uint8Array(await file.arrayBuffer());

    let extractedText = "";
    if (ext === ".txt" || ext === ".md") {
      extractedText = new TextDecoder().decode(bytes).slice(0, 50_000);
    }

    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const blob = await put(`kyds/${filename}`, file, {
        access: "public",
      });
      return NextResponse.json({
        url: blob.url,
        originalName: file.name,
        extractedText,
      });
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });
    const targetPath = path.join(uploadsDir, filename);
    await fs.writeFile(targetPath, bytes);

    return NextResponse.json({
      url: `/uploads/${filename}`,
      originalName: file.name,
      extractedText,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to save uploaded file." },
      { status: 500 }
    );
  }
}
