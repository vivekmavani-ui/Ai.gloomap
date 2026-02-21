export type WebsiteGoal = "Leads" | "Sales" | "Portfolio";

export interface BusinessInput {
  businessName: string;
  industry: string;
  services: string;
  targetAudience: string;
  country: string;
  websiteGoal: WebsiteGoal;
}

export interface SitemapNode {
  id: string;
  title: string;
  children: SitemapNode[];
}

export interface GenerateSitemapResponse {
  sitemap: SitemapNode;
}
