import { pageMetadata } from "@/lib/seo";
import { relatedService } from "@/lib/services";
import { DetailSchema } from "@/components/detail-schema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOriginalWordPressImageUrl, getProjects, plainText } from "@/lib/wordpress";

import { brief, httpUrl, relatedProjects, tags } from "@/lib/project-display";
import { ProjectGallery } from "@/components/project-gallery";
import styles from "@/components/work.module.css";

const features = [
  ["CRM integration", "M3 4h8v6H3z M13 14h8v6h-8z M7 10v7h6"],
  ["REST API", "M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18"],
  ["API development", "M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18"],
  ["Database Development", "M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0 M3 6v12a9 3 0 0 0 18 0V6 M3 12a9 3 0 0 0 18 0"],
  ["WordPress", "M3 4h18v16H3z M3 9h18 M9 9v11"],
  ["Backend development", "M3 3h18v7H3z M3 14h18v7H3z M7 6.5h1 M7 17.5h1"],
  ["Frontend Development", "M3 4h18v16H3z M3 9h18 M9 9v11"],
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = (await getProjects()).find((item) => item.slug === slug);
  if (!project) notFound();

  return pageMetadata({
    path: `/projects/${encodeURIComponent(slug)}`,
    image: project.detail_image || project.thumbnail_image,
    title: `${plainText(project.title)} | Ashish Sharma`,
    description: plainText(project.short_description || project.excerpt || project.content || brief(project).solution || project.title),
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = await getProjects();
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const image = await getOriginalWordPressImageUrl(
    httpUrl(project.detail_image) || httpUrl(project.thumbnail_image),
  );
  const description = project.short_description || project.excerpt || project.content;
  const stack = tags(project);
  const technologies = stack.join(", ");
  const { category, goal, solution } = brief(project);
  const related = relatedProjects(project, projects);
  const mobile = httpUrl(project.mobile_image);
  const live = httpUrl(project.live_url) || httpUrl(project.website_url) || httpUrl(project.project_url);
  const highlights = features.filter(([name]) => stack.includes(name)).slice(0, 3);
  const service = relatedService([technologies, project.category, project.title].join(" "));

  return (
    <main className="project-main portfolio-detail-page">
      <DetailSchema section="projects" title={plainText(project.title)} slug={slug} />

      <section className="portfolio-breadcrumb-band">
        <div className="portfolio-breadcrumb-shell">
          <nav className="portfolio-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/projects">Portfolio</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{plainText(project.title)}</span>
          </nav>
        </div>
      </section>
      <div className="shell portfolio-detail-shell">
        <section className="project-intro">
          <div>
            <span className="eyebrow">{plainText(category)}</span>
            <h1>{plainText(project.title)}</h1>
            <div className={styles.tags}>
              {stack.slice(0, 4).map(name => <span key={name}>{name}</span>)}
            </div>
            {live && <a className={styles.visit} href={live} target="_blank" rel="noopener noreferrer">Visit website &#8599;</a>}
          </div>
          <span className="project-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        </section>
        {image && (
          <figure className="project-preview monitor-preview">
            <div className={styles.devices}>
              <div>
                <div className="monitor-frame">
                  <div
                    className="monitor-screen"
                    role="region"
                    aria-label={`${plainText(project.title)} website preview on monitor. Scroll inside the screen to view the full page.`}
                    tabIndex={0}
                  >
                    <Image
                      src={image}
                      alt={`${plainText(project.title)} full-page website preview`}
                      width={1200}
                      height={800}
                      sizes="(max-width: 767px) 100vw, 1040px"
                      quality={90}
                      preload
                    />
                  </div>
                </div>
                <div className="monitor-stand" aria-hidden="true">
                  <div className="monitor-stand-neck" />
                  <div className="monitor-stand-foot" />
                </div>
              </div>
              <div className={styles.phone} tabIndex={0} role="region"
                aria-label={mobile ? "Mobile screenshot" : "Scaled website screenshot"}>
                <Image src={mobile || image} alt="" width={390} height={844} sizes="220px" quality={90} />
              </div>
            </div>
            <figcaption>
              <a href={image} target="_blank" rel="noopener noreferrer">Open full screenshot &#8599;</a>
              <span>Scroll inside the preview to explore the page.</span>
              <span className={styles.deviceLabel}>{mobile ? "Mobile screenshot" : "Scaled desktop preview"}</span>
            </figcaption>
          </figure>
        )}
        <section className="project-overview">
          <div className={styles.story}>
            <span className="eyebrow">PROJECT OVERVIEW</span>
            <h2>{goal ? "The goal" : "About this project"}</h2>
            <p>{goal || plainText(description) || plainText(project.title)}</p>
            {solution && <><h2>The solution</h2><p>{solution}</p></>}
            {goal && plainText(description) && (
              <details className={styles.notes}>
                <summary>Project description</summary>
                <p>{plainText(description)}</p>
              </details>
            )}
            {highlights.length > 0 && (
              <div className={styles.features}>
                {highlights.map(([name, path]) => (
                  <div key={name}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                      <path d={path} />
                    </svg>
                    {name === "WordPress" ? "WordPress CMS" : name}
                  </div>
                ))}
              </div>
            )}
            <Link href={"/services/" + service.slug}>{service.name} services &#8594;</Link>
          </div>
          <aside className="project-summary">
            <h2>Project details</h2>
            <dl>
              <div><dt>Category</dt><dd>{plainText(category)}</dd></div>
              {project.client && <div><dt>Client</dt><dd>{plainText(project.client)}</dd></div>}
              {(project.year || project.date) && <div><dt>Completed</dt><dd>{plainText(project.year || project.date)}</dd></div>}
            </dl>
            {stack.length > 0 && <>
              <h3 className={styles.label}>Technology &amp; tools</h3>
              <div className={styles.tags}>{stack.map(name => (
                <span key={name}>
                  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"
                    fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                    <path d={features.find(([tag]) => tag === name)?.[1] || "M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18"} />
                  </svg>
                  {name}
                </span>
              ))}</div>
            </>}
          </aside>
        </section>
        {related.length > 0 && (
          <section className={styles.related}>
            <h2>Related projects</h2>
            <ProjectGallery projects={related} />
          </section>
        )}
        <section className="project-cta">
          <div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Start a similar project</h2></div>
          <Link className="button" href="/#contacts">Discuss your project <span aria-hidden="true">↗</span></Link>
        </section>
        {projects.length > 1 && (
          <nav className="project-pager" aria-label="More projects">
            <Link href={`/projects/${encodeURIComponent(previous.slug)}`}><small>← Previous project</small><strong>{plainText(previous.title)}</strong></Link>
            <Link href={`/projects/${encodeURIComponent(next.slug)}`}><small>Next project →</small><strong>{plainText(next.title)}</strong></Link>
          </nav>
        )}
      </div>
    </main>
  );
}
