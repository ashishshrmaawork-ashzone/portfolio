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
    title: service.metaTitle,
    description: service.metaDescription,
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
  return <main className={styles.detail}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <nav className={styles.trail} aria-label="Breadcrumb">
      <Link href="/">Home</Link> / <Link href="/services">Services</Link> /
      <span aria-current="page">{service.name}</span>
    </nav>
    <header className={styles.hero}>
      <div>

        <h1>{service.name.split(" ")[0]} <span>{service.name.split(" ").slice(1).join(" ")}</span></h1>
        <p>{service.summary}</p>
        <div className={styles.actions}>
          <Link href="/#contacts">Discuss your project &rarr;</Link>
          <Link href="/website-cost-calculator">Estimate cost</Link>
        </div>
      </div>
      <svg className={styles.art} viewBox="0 0 500 360" aria-hidden="true">
        <circle cx="258" cy="180" r="178" fill="#dedfff"/>
        <g transform="rotate(-5 250 180)">
          <rect x="54" y="50" width="396" height="264" rx="18" fill="#bbc0fa"/>
          <rect x="54" y="42" width="396" height="264" rx="18" fill="white"/>
          <path d="M54 82H450" stroke="#e3e6fc"/>
          {[76,89,102].map(x => <circle key={x} cx={x} cy="63" r="4" fill="#949de7"/>)}
          <rect x="150" y="56" width="204" height="14" rx="7" fill="#eef0fc"/>
          <rect x="76" y="108" width="118" height="13" rx="6" fill="#262964"/>
          <rect x="76" y="129" width="90" height="13" rx="6" fill="#5452df"/>
          <path d="M76 161H198M76 173H180" stroke="#d3d8ef" strokeWidth="6"/>
          <rect x="76" y="191" width="64" height="21" rx="10" fill="#524ae6"/>
          <rect x="222" y="102" width="206" height="118" rx="10" fill="#d9e1ff"/>
          <circle cx="370" cy="139" r="21" fill="#ffb568"/>
          <path d="M222 192L284 132L367 220H232Q222 220 222 210Z" fill="#9187fa"/>
          <path d="M272 220L354 161L428 204V210Q428 220 418 220Z" fill="#5049d7"/>
          {[76,197,318].map(x => <rect key={x} x={x} y="239" width="110" height="46" rx="7" fill="#f0f2ff"/>)}
        </g>
        <g transform="rotate(8 410 260)">
          <rect x="356" y="206" width="110" height="110" rx="26" fill="#29276e"/>
          {service.slug === "wordpress-development" ? <>
            <circle cx="411" cy="261" r="39" fill="none" stroke="white" strokeWidth="3"/>
            <text x="411" y="280" textAnchor="middle" fontFamily="Georgia,serif" fontSize="56" fill="white">W</text>
          </> : <text x="411" y="272" textAnchor="middle" fontSize="34" fontWeight="700" fill="white">{service.symbol}</text>}
        </g>
        <path d="M33 232L109 264L78 272L66 303Z" fill="#6358ed" stroke="white" strokeWidth="5" strokeLinejoin="round"/>
        <path d="M454 32v32m-16-16h32M26 134v20m-10-10h20" stroke="#7166eb" strokeWidth="5" strokeLinecap="round"/>
      </svg>
    </header>
    <section className={styles.scope}>
      <h2>Project scope</h2>
      <ol>{service.scope.map((step, index) => <li key={step}>
        <span>0{index + 1}</span>
        <h3>{service.steps[index]}</h3>
        <p>{step}</p>
      </li>)}</ol>
    </section>
    <section className={styles.answer}>
      <h2>{service.question}</h2>
      <p>{service.answer}</p>
    </section>
    <div className={styles.resources}>
      <section>
        <h2>Explore my work</h2>
        {work.map(p => <Link key={p.slug} href={"/projects/" + encodeURIComponent(p.slug)}>{plainText(p.title)}</Link>)}
        <Link href="/projects">All projects &rarr;</Link>
      </section>
      <section>
        <h2>Further reading</h2>
        {reading.map(p => <Link key={p.slug} href={"/blog/" + encodeURIComponent(p.slug)}>{plainText(p.title)}</Link>)}
        <Link href="/blog">Web development blog &rarr;</Link>
      </section>
    </div>
    <nav className={styles.more} aria-label="Other services">
      <h2>Other services</h2>
      {services.filter(item => item.slug !== service.slug).map(item =>
        <Link key={item.slug} href={"/services/" + item.slug}>{item.name}</Link>
      )}
    </nav>
  </main>;
}
