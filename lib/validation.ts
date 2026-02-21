import { z } from "zod";

export const businessInputSchema = z.object({
  businessName: z.string().min(2),
  industry: z.string().min(2),
  services: z.string().min(2),
  targetAudience: z.string().min(2),
  country: z.string().min(2),
  websiteGoal: z.enum(["Leads", "Sales", "Portfolio"]),
});

export const sitemapNodeSchema: z.ZodTypeAny = z.lazy(() =>
  z.object({
    id: z.string().min(1),
    title: z.string().min(1),
    children: z.array(sitemapNodeSchema),
  }),
);
