import type { Metadata } from "next";

export const siteUrl = "https://ashishshrmaa.vercel.app";

type PageInfo = {
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  image?: string;
};

export function pageMetadata({ path, title, description, type = "website", image }: PageInfo): Metadata {
  const url = new URL(path, siteUrl).href;
  const text = description.replace(/\s+/g, " ").trim() || title;
  const summary = text.length > 160 ? text.slice(0, 159).replace(/\s+\S*$/, "") + "…" : text;
  const preview = image && URL.canParse(image, siteUrl) ? new URL(image, siteUrl) : null;
  const images = [preview?.protocol === "https:" ? preview.href : siteUrl + "/ashish-sharma.png"];
  const shared = { title, description: summary, images };

  return {
    title,
    description: summary,
    alternates: { canonical: url },
    openGraph: { ...shared, type, url, siteName: "Ashish", locale: "en_US" },
    twitter: { ...shared, card: "summary_large_image" },
    robots: { googleBot: { "max-image-preview": "large" } },
  };
}
