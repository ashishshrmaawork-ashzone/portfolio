import { siteUrl } from "@/lib/seo";

type Detail = {
  section: "blog" | "projects";
  title: string;
  slug: string;
  date?: string;
  image?: string;
};

export function DetailSchema({ section, title, slug, date, image }: Detail) {
  const parent = siteUrl + "/" + section;
  const url = parent + "/" + encodeURIComponent(slug);
  const graph: Record<string, unknown>[] = [{
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl + "/" },
      { "@type": "ListItem", position: 2, name: section === "blog" ? "Blog" : "Portfolio", item: parent },
      { "@type": "ListItem", position: 3, name: title, item: url },
    ],
  }];

  if (section === "blog") {
    const cover = image && URL.canParse(image, siteUrl) ? new URL(image, siteUrl) : null;
    graph.push({
      "@type": "BlogPosting",
      headline: title,
      mainEntityOfPage: url,
      author: { "@type": "Person", name: "Ashish Sharma", url: siteUrl + "/" },
      datePublished: date && !Number.isNaN(Date.parse(date)) ? date : undefined,
      image: cover?.protocol === "https:" ? cover.href : undefined,
    });
  }

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}
