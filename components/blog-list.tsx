"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { articlePage, blogHref } from "@/lib/blog-view";
import { BlogCard, type ArticleSummary } from "./blog-card";
import styles from "@/app/blog/blog.module.css";

function Search({ initial, category }: { initial: string; category: string }) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (input.current && document.activeElement !== input.current) input.current.value = initial;
  }, [initial]);
  return (
    <label className={styles.search}>
      <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" aria-hidden="true">
        <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
      </svg>
      <input type="search" ref={input} aria-label="Search articles" placeholder="Search articles" defaultValue={initial}
        onChange={event => {
          window.history.replaceState(null, "", blogHref(1, event.target.value, category));
        }} />
    </label>
  );
}

export function BlogList({ posts }: { posts: ArticleSummary[] }) {
  const params = useSearchParams();
  const query = params.get("q") || "";
  const category = params.get("category") || "";
  const categories = ["", ...new Set(posts.map(post => post.category).filter(Boolean))];
  const { items, page, pages, total, start } = articlePage(posts, query, category, params.get("page") || "");
  const numbers = Array.from({ length: pages }, (_, n) => n + 1)
    .filter(n => n === 1 || n === pages || Math.abs(n - page) <= 1);
  const href = (n: number) => blogHref(n, query, category) + "#articles";

  return (
    <section id="articles" className={styles.list} aria-label="Articles">
      <div className={styles.toolbar}>
        <nav className={styles.filters} aria-label="Article categories">
          {categories.map(item => (
            <Link key={item} href={blogHref(1, query, item)} scroll={false}
              aria-current={item === category ? "page" : undefined}>
              {item || "All articles"}
            </Link>
          ))}
        </nav>
        <Search initial={query} category={category} />
      </div>
      <p role="status" className={styles.count}>
        {total > 0 ? `Showing ${start + 1}–${start + items.length} of ${total} ${total === 1 ? "article" : "articles"}` : "No matching articles"}
      </p>
      <div className={styles.grid}>
        {items.map(post => <BlogCard key={post.id} post={post} />)}
      </div>
      {!total && <Link className={styles.reset} href="/blog" scroll={false}>Clear search and filters</Link>}
      {pages > 1 && (
        <nav className={styles.pagination} aria-label="Blog pages">
          {page > 1 && <Link aria-label="Previous page" rel="prev" href={href(page - 1)}>←</Link>}
          {numbers.map((n, index) => (
            <span key={n}>
              {index > 0 && n - numbers[index - 1] > 1 && <span aria-hidden="true">…</span>}
              <Link href={href(n)} aria-label={"Page " + n} aria-current={n === page ? "page" : undefined}>{n}</Link>
            </span>
          ))}
          {page < pages && <Link aria-label="Next page" rel="next" href={href(page + 1)}>→</Link>}
        </nav>
      )}
    </section>
  );
}
