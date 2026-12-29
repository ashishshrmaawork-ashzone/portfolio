import Link from "next/link";
import { services } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import styles from "./services.module.css";

export const metadata = pageMetadata({
  path: "/services",
  title: "Web Development Services in India | Ashish Sharma",
  description: "Explore WordPress, Next.js and PHP development, website design, ecommerce, technical SEO and maintenance services from Ashish Sharma.",
});

export default function Services() {
  return <main className={styles.page}>
    <span>ASHISH SHARMA / SERVICES</span>
    <h1>Web development services</h1>
    <p>Choose the work you need, or <Link href="/#contacts">tell me what’s getting in your way</Link>.</p>
    <div className={styles.grid}>
      {services.map(service => <Link key={service.slug} href={"/services/" + service.slug}>
        <h2>{service.name} ↗</h2><p>{service.summary}</p>
      </Link>)}
    </div>
    <Link href="/website-cost-calculator">Plan your first-year website budget →</Link>
  </main>;
}
