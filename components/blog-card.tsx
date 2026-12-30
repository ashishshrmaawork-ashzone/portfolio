import Link from "next/link";
import { plainText, type BlogPost } from "@/lib/wordpress";
import styles from "@/app/blog/blog.module.css";

export function articleSummary(post: BlogPost) {
  const content = plainText(post.content);
  const date = post.date.slice(0, 10);
  return {
    id: post.id,
    slug: post.slug,
    title: plainText(post.title),
    category: plainText(post.category),
    excerpt: plainText(post.excerpt) || content.slice(0, 180),
    image: post.featured_image,
    minutes: Math.max(1, Math.ceil(content.split(/\s+/).length / 220)),
    date: date && !Number.isNaN(Date.parse(date))
      ? new Date(date).toLocaleDateString("en-GB", { month: "short", year: "numeric", day: "numeric", timeZone: "UTC" })
      : "",
  };
}

export type ArticleSummary = ReturnType<typeof articleSummary>;

export function BlogCard({ post }: { post: ArticleSummary }) {
  return (
    <article className={styles.card}>
      <Link href={"/blog/" + encodeURIComponent(post.slug)}>
        <div className={styles.cover}>
          {post.image ? <img src={post.image} alt="" width="800" height="450" loading="lazy" /> :
            <span aria-hidden="true">&lt;/&gt;</span>}
        </div>
        <div className={styles.cardText}>
          <div className={styles.meta}>
            <span>{post.category}</span>
            {post.date && <small>{post.date}</small>}
            <small>{post.minutes} min read</small>
          </div>
          <h2>{post.title}</h2>
          <p>{post.excerpt}</p>
          <strong>Read article <span aria-hidden="true">↗</span></strong>
        </div>
      </Link>
    </article>
  );
}
