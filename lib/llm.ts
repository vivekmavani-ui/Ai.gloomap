import OpenAI from "openai";
import { sitemapNodeSchema } from "@/lib/validation";
import { BusinessInput, SitemapNode } from "@/types/sitemap";

const fallbackSitemap = (input: BusinessInput): SitemapNode => ({
  id: "home",
  title: input.businessName,
  children: [
    { id: "about", title: "About", children: [] },
    { id: "services", title: "Services", children: [] },
    { id: "contact", title: "Contact", children: [] },
  ],
});

export async function generateSitemapWithAI(input: BusinessInput): Promise<SitemapNode> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return fallbackSitemap(input);

  const client = new OpenAI({ apiKey });
  const prompt = `Generate a website sitemap JSON for this business. Return only valid JSON in this shape: {"id":"home","title":"...","children":[{"id":"...","title":"...","children":[]}]}\nBusiness: ${JSON.stringify(input)}`;

  const completion = await client.responses.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    input: prompt,
    temperature: 0.2,
  });

  const text = completion.output_text?.trim();
  if (!text) return fallbackSitemap(input);

  try {
    const parsed = sitemapNodeSchema.safeParse(JSON.parse(text));
    return parsed.success ? (parsed.data as SitemapNode) : fallbackSitemap(input);
  } catch {
    return fallbackSitemap(input);
  }
}
