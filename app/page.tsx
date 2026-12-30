import { pageMetadata, siteUrl } from "@/lib/seo";
import "./homepage.css";
import { Homepage } from "@/components/homepage";

export const revalidate = 60;

const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Ashish",
  alternateName: ["Ashish Sharma", "Ashish Sharma Portfolio"],
  url: siteUrl + "/",
  publisher: {
    "@type": "Person",
    name: "Ashish Sharma",
    url: siteUrl + "/",
  },
};

export const metadata = pageMetadata({
  path: "/",
  title: "Ashish Sharma | Full Stack Developer & Web Solutions Expert",
  description:
    "Ashish Sharma builds fast, useful digital products with PHP, WordPress, JavaScript, React and Next.js.",
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteStructuredData) }}
      />
      <Homepage />
    </>
  );
}
