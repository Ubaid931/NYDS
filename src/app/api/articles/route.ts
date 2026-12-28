import { NextResponse } from "next/server";
import { getPublishedArticles } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || undefined;
  const category = searchParams.get("category") || undefined;

  const articles = await getPublishedArticles({ query, category });
  return NextResponse.json({ articles });
}
