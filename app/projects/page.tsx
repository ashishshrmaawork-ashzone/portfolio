import { pageMetadata } from "@/lib/seo";
import { ProjectGallery } from "@/components/project-gallery";
import { getProjects } from "@/lib/wordpress";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  path: "/projects",
  title: "Portfolio | Ashish Sharma",
  description: "Explore websites built by Ashish Sharma, with project details, technologies used and links to the finished work.",
});

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="portfolio-page">
      <section className="portfolio-breadcrumb-band">
        <div className="portfolio-breadcrumb-shell">
          <nav className="portfolio-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Portfolio</span>
          </nav>
          <span className="portfolio-breadcrumb-eyebrow">ASHISH SHARMA</span>
          <h1>Project portfolio</h1>
          <p>Browse by technology or open a project to explore the design and development work.</p>
        </div>
      </section>
      <section className="portfolio-gallery-section" aria-labelledby="portfolio-heading">
        <h2 className="visually-hidden" id="portfolio-heading">Selected portfolio projects</h2>
        <ProjectGallery projects={projects} browse />
        {!projects.length && <p>No projects have been published yet.</p>}
      </section>
    </main>
  );
}
