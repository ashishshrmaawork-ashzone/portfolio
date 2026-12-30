import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { getBlogPosts, loadSiteSettings } from "@/lib/wordpress";
import { articleSummary } from "@/components/blog-card";
import { BlogList } from "@/components/blog-list";
import { blogHref } from "@/lib/blog-view";
import styles from "./blog.module.css";

type Props = { searchParams: Promise<{ page?: string | string[] }> };

export async function generateMetadata({ searchParams }: Props) {
  const { page } = await searchParams;
  const number = typeof page === "string" && /^[1-9]\d*$/.test(page) && Number.isSafeInteger(+page) ? +page : 1;
  const base = { path: "/blog", title: "Web Development Blog" };
  return pageMetadata({
    path: number === 1 ? base.path : blogHref(number),
    title: base.title + (number > 1 ? " – Page " + number : "") + " | Ashish Sharma",
    description: "Practical articles by Ashish Sharma on website planning, mobile design, web development and launch checklists.",
  });
}

export default async function BlogPage({ searchParams }: Props) {
  await searchParams;
  const [posts, settings] = await Promise.all([getBlogPosts(), loadSiteSettings()]);
  return (
    <main className={styles.page} id="blog-main">
      <header className={styles.hero}>
        <div className={styles.shell}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <span aria-current="page">Blog</span>
          </nav>
          <span className={styles.kicker}>{settings.blog_eyebrow || "Ashish Sharma · Blog"}</span>
          <h1>{settings.blog_title || <>Web development <em>notes</em></>}</h1>
          <p>{settings.blog_intro || "Practical guides to planning, building and launching your website."}</p>
        </div>
      </header>
      <div className={styles.shell}>
        <BlogList posts={posts.map(articleSummary)} />
        <section className={styles.cta}>
          <h2>Planning a website?</h2>
          <Link href="/website-cost-calculator">Estimate your budget →</Link>
        </section>
      </div>
    </main>
  );
}
