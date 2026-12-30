export const postsPerPage = 9;

export function articlePage<T extends { category: string; title: string; excerpt: string }>(
  articles: T[], search: string, category: string, requested: string,
) {
  const query = search.trim().toLowerCase();
  const results = articles.filter(post =>
    (!category || post.category === category) &&
    (!query || [post.title, post.category, post.excerpt].join(" ").toLowerCase().includes(query))
  );
  const pages = Math.ceil(results.length / postsPerPage);
  const page = Math.min(pages || 1, /^[1-9]\d*$/.test(requested) ? Number(requested) : 1);
  const start = (page - 1) * postsPerPage;
  return { items: results.slice(start, start + postsPerPage), page, pages, start, total: results.length };
}

export function blogHref(page: number, search = "", category = "") {
  const params = new URLSearchParams();
  if (search) params.set("q", search);
  if (category) params.set("category", category);
  if (page > 1) params.set("page", String(page));
  return params.size ? "/blog?" + params.toString() : "/blog";
}
