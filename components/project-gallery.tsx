"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { plainText, type PortfolioProject } from "@/lib/wordpress";
import { brief, httpUrl, tags } from "@/lib/project-display";
import styles from "./work.module.css";

const batch = 6;

export function ProjectGallery({ projects, browse = false }: {
  projects: PortfolioProject[];
  browse?: boolean;
}) {
  const [filter, setFilter] = useState("All");
  const [limit, setLimit] = useState(batch);
  const [failed, setFailed] = useState<string[]>([]);
  const entries = projects.map(project => ({
    project, category: plainText(brief(project).category), stack: tags(project),
  }));
  const filters = ["All", ...["WordPress", "React", "PHP", "Laravel", "Ecommerce"].filter(name =>
    entries.some(({ stack, category }) => stack.includes(name) || category === name))];
  const matches = entries.filter(({ stack, category }) =>
    !browse || filter === "All" || stack.includes(filter) || category === filter);
  const visible = browse ? matches.slice(0, limit) : matches;

  return (
    <div className={styles.gallery}>
      {browse && entries.length > 0 && (
        <div className={styles.tools}>
          <div role="group" aria-label="Filter projects">
            {filters.map(name => (
              <button type="button" key={name} aria-pressed={name === filter}
                onClick={() => { setFilter(name); setLimit(batch); }}>
                {name}
              </button>
            ))}
          </div>
          <span role="status">{visible.length} of {matches.length} projects</span>
        </div>
      )}
      <div className={styles.grid}>
        {visible.map(({ project, category, stack }) => {
          const title = plainText(project.title);
          const image = [project.thumbnail_image, project.detail_image]
            .map(httpUrl).find(url => url && !failed.includes(url));
          return (
            <Link key={project.id} className={styles.card} href={"/projects/" + encodeURIComponent(project.slug)}>
              <div className={styles.frame}>
                <div className={styles.dots} aria-hidden="true"><i /></div>
                <div className={styles.crop}>
                  {image ? (
                    <Image src={image} alt="" width={960} height={640} quality={90}
                      onError={() => setFailed(current => [...current, image])}
                      sizes="(max-width: 640px) 92vw, (max-width: 960px) 46vw, 400px" />
                  ) : <span aria-hidden="true">{title.slice(0, 1)}</span>}
                </div>
              </div>
              <div className={styles.caption}>
                <small>{category}</small>
                <h3>{title}</h3>
                <div className={styles.tags}>
                  {stack.slice(0, 3).map(tag => <span key={tag}>{tag}</span>)}
                </div>
                <strong>View project <span aria-hidden="true">↗</span></strong>
              </div>
            </Link>
          );
        })}
      </div>
      {browse && visible.length < matches.length && (
        <button className={styles.more} type="button" onClick={() => setLimit(limit + batch)}>
          Load more projects ↓
        </button>
      )}
    </div>
  );
}
