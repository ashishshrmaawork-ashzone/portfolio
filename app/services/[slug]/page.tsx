import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/lib/services";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { getProjects, getBlogPosts, plainText } from "@/lib/wordpress";
import styles from "../services.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

async function resolveService({ params }: Props) {
  const { slug } = await params;
  return services.find(service => service.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const service = await resolveService(props);
  return pageMetadata({
    path: "/services/" + service.slug,
    title: service.name + " in India | Ashish Sharma",
    description: service.summary,
  });
}

export default async function ServicePage(props: Props) {
  const service = await resolveService(props);
  const [projects, articles] = await Promise.all([getProjects(), getBlogPosts()]);
  const work = projects.filter(p => service.match.test([p.category, p.title, p.short_description, ...p.technologies.map(t => t.name)].join(" "))).slice(0, 3);
  const reading = articles.filter(p => service.match.test(p.title + " " + p.excerpt)).slice(0, 2);
  const schema = {
    "@context": "https://schema.org", "@type": "Service",
    name: service.name, description: service.summary, url: siteUrl + "/services/" + service.slug,
    provider: { "@type": "Person", name: "Ashish Sharma", url: siteUrl + "/" },
  };
  return <main className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <Link href="/services">← All services</Link>
    <h1>{service.name}</h1>
    <p>{service.summary}</p>
    <div className={styles.grid}>
      <section>
        <h2>What we’ll cover</h2>
        <ul>{service.scope.map(step => <li key={step}>{step}</li>)}</ul>
        <h2>{service.question}</h2><p>{service.answer}</p>
      </section>
      <aside>
        <h2>Explore my work</h2>
        {work.map(p => <Link key={p.slug} href={"/projects/" + encodeURIComponent(p.slug)}>{plainText(p.title)} ↗</Link>)}
        <Link href="/projects">All projects →</Link>
        <h2>Further reading</h2>
        {reading.map(p => <Link key={p.slug} href={"/blog/" + encodeURIComponent(p.slug)}>{plainText(p.title)}</Link>)}
        <Link href="/blog">Web development blog →</Link>
      </aside>
    </div>
    <div className={styles.actions}>
      <Link href="/#contacts">Discuss your project</Link>
      <Link href="/website-cost-calculator">Calculate website costs →</Link>
    </div>
  </main>;
}
