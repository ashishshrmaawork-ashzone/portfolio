import Link from "next/link";
import { services } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import styles from "./directory.module.css";

export const metadata = pageMetadata({
  path: "/services",
  title: "Web Development Services in India | Ashish Sharma",
  description: "Explore WordPress, Next.js and PHP development, website design, ecommerce, technical SEO and maintenance services from Ashish Sharma.",
});

const icons: Record<string, string> = {
  "wordpress-development": "M3 4h18v16H3z M3 9h18 M9 9v11 M12 13h6 M12 16h4 M6 6.5h.1",
  "nextjs-development": "M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18",
  "php-development": "M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0 M3 6v12a9 3 0 0 0 18 0V6 M3 12a9 3 0 0 0 18 0",
  "website-design": "M3 21l3-8L16 3a3.5 3.5 0 0 1 5 5L11 18z M6 13l5 5 M14 5l5 5 M15 20h6",
  "website-maintenance": "M12 2l8 3v6q0 7-8 11-8-4-8-11V5z M8.5 11.5l2.5 2.5 5-5",
  "speed-optimization": "M3 18a10 10 0 1 1 18 0 M12 14l5-6 M5 11l1 .5 M10 6l.5 1 M10 15a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
  seo: "M2 10a8 8 0 1 0 16 0 8 8 0 1 0-16 0 M16 16l6 6 M6 12l3-4 2 2 3-4",
  "ecommerce-development": "M4 7h16l1 14H3z M8 10V6a4 4 0 0 1 8 0v4",
};

export default function Services() {
  return (
    <main className={styles.directory}>
      <header className={styles.intro}>
        <span>Ashish Sharma</span>
        <h1>Web development <em>services</em></h1>
        <p>Launch a new site, add a feature or improve the one you have.</p>
      </header>
      <div className={styles.cards}>
        {services.map(service => (
          <Link className={styles.card} key={service.slug} href={"/services/" + service.slug}>
            <svg width="54" height="54" viewBox="0 0 24 24" aria-hidden="true"
              fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d={icons[service.slug]} />
            </svg>
            <h2>{service.name}</h2>
            <p>{service.summary}</p>
            <span>View service <b aria-hidden="true">&rarr;</b></span>
          </Link>
        ))}
        <section className={styles.plan}>
          <h2>What will your website cost?</h2>
          <p>Choose your features to estimate your first year of website expenses.</p>
          <Link href="/website-cost-calculator">Calculate costs &rarr;</Link>
          <Link href="/#contacts">Discuss your project</Link>
        </section>
      </div>
    </main>
  );
}
