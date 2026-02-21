import { NextResponse } from "next/server";
import { businessInputSchema } from "@/lib/validation";
import { generateSitemapWithAI } from "@/lib/llm";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = businessInputSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten() }, { status: 400 });
  }

  const sitemap = await generateSitemapWithAI(parsed.data);
  return NextResponse.json({ sitemap });
}
