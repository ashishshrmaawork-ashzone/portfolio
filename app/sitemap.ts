import { siteUrl } from "@/lib/seo";
import { services } from "@/lib/services";
import type { MetadataRoute } from "next";
import { getBlogPosts, getProjects } from "@/lib/wordpress";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts] = await Promise.all([getProjects(), getBlogPosts()]);

  return [
    { url: siteUrl + "/services" },
    { url: siteUrl + "/testimonials", changeFrequency: "weekly" },
    { url: siteUrl + "/website-cost-calculator" },
    ...services.map(service => ({ url: siteUrl + "/services/" + service.slug })),
    { url: siteUrl + "/", changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/terms-and-conditions`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/resume`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/projects`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...projects.map((project) => ({
      url: `${siteUrl}/projects/${encodeURIComponent(project.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${encodeURIComponent(post.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
