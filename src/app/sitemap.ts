import type { MetadataRoute } from "next";
import { posts, services } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "weekly"], ["/services/", 0.9, "monthly"], ["/contact/", 0.9, "yearly"], ["/pricing/", 0.8, "monthly"],
    ["/process/", 0.7, "yearly"], ["/industries/", 0.7, "monthly"], ["/about/", 0.6, "yearly"], ["/faq/", 0.7, "monthly"],
    ["/blog/", 0.7, "weekly"], ["/privacy/", 0.2, "yearly"], ["/terms/", 0.2, "yearly"], ["/cookies/", 0.2, "yearly"], ["/refund-policy/", 0.2, "yearly"],
  ];
  return [
    ...pages.map(([p, priority, changeFrequency]) => ({ url: absoluteUrl(p), lastModified: now, changeFrequency, priority })),
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}/`), lastModified: now, changeFrequency: "monthly" as const, priority: 0.85 })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}/`), lastModified: new Date(p.date), changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
