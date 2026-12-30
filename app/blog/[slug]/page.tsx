import styles from "../blog.module.css";
import { BlogCard, articleSummary } from "@/components/blog-card";
import { pageMetadata } from "@/lib/seo";
import { relatedService } from "@/lib/services";
import { DetailSchema } from "@/components/detail-schema";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPosts, plainText } from "@/lib/wordpress";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getBlogPosts()).find((item) => item.slug === slug);
  if (!post) notFound();
  return pageMetadata({
    path: `/blog/${encodeURIComponent(slug)}`,
    type: "article",
    image: post.featured_image,
    title: `${plainText(post.title)} | Ashish Sharma`,
    description: plainText(post.excerpt || post.content),
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const posts = await getBlogPosts();
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  const title = plainText(post.title);
  const service = relatedService([title, post.category, plainText(post.excerpt)].join(" "));
  const summary = articleSummary(post);
  const hasHeadings = /<h[2-6]\b/i.test(post.content);
  const blocks = post.content
    .split(/(<h[2-6]\b[^>]*>[\s\S]*?<\/h[2-6]>)/gi)
    .flatMap(part => {
      const heading = /^<h[2-6]\b/i.test(part);
      return plainText(part).split(/\n{2,}/).map(text => ({ text: text.trim(), heading }));
    })
    .filter(block => block.text)
    .map((block, index) => ({
      ...block,
      id: "section-" + index,
      heading: block.heading || (!hasHeadings && !post.date && index % 2 === 0 && block.text.length < 70),
    }));
  const headings = blocks.filter(block => block.heading);
  const related = posts.filter(item => item.slug !== slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

  return (
    <main className={styles.page} id="blog-main">
      <DetailSchema section="blog" title={title} slug={slug} date={post.date} image={post.featured_image} />
      <header className={styles.hero}>
        <div className={styles.shell}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/blog">Blog</Link> / <span aria-current="page">{title}</span>
          </nav>
          <span className={styles.kicker}>{summary.category}</span>
          <h1>{title}</h1>
          {post.excerpt && <p>{plainText(post.excerpt)}</p>}
          <div className={styles.byline}>
            <span aria-hidden="true">AS</span> Ashish Sharma
            {summary.date && <time dateTime={post.date}>{summary.date}</time>}
            <small>{summary.minutes} min read</small>
          </div>
        </div>
      </header>
      <div className={styles.shell}>
        <div className={styles.layout}>
          <article className={styles.body} aria-label={title}>
            {post.featured_image && <img src={post.featured_image} alt="" width="1200" height="620" />}
            {blocks.map(({ heading, text, id }) => heading
              ? <h2 key={id} id={id}>{text}</h2>
              : <p key={id}>{text}</p>)}
          </article>
          <aside className={styles.sidebar}>
            {headings.length > 0 && (
              <nav aria-label="On this page">
                <h2>On this page</h2>
                {headings.map(({ id, text }) => <a key={id} href={"#" + id}>{text}</a>)}
              </nav>
            )}
            <div>
              <h2>Useful links</h2>
              <Link href={"/services/" + service.slug}>{service.name} →</Link>
              <Link href="/website-cost-calculator">Website cost calculator →</Link>
              <Link href="/blog">All articles →</Link>
            </div>
          </aside>
        </div>
        <section className={styles.cta}>
          <h2>Have a project in mind?</h2>
          <Link href="/#contacts">Discuss your project →</Link>
        </section>
        {related.length > 0 && (
          <section className={styles.related}>
            <h2>More articles</h2>
            <div className={styles.grid}>
              {related.map(item => <BlogCard key={item.id} post={articleSummary(item)} />)}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
