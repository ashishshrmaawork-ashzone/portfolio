import Link from "next/link";
import { ProjectGallery } from "@/components/project-gallery";
import { getProjects } from "@/lib/wordpress";

export async function HomePortfolioSection() {
  const projects = await getProjects(60);

  return (
    <section className="rn-portfolio-area rn-section-gap section-separator" id="portfolio">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-title text-center">
              <span className="subtitle">Portfolio</span>
              <h2 className="title">Selected work</h2>
            </div>
          </div>
        </div>
        {projects.length > 0 && <ProjectGallery projects={projects.slice(0, 6)} />}
        {projects.length === 0 && (
          <p className="text-center" role="status">
            No projects published yet.
          </p>
        )}
        {projects.length > 0 && (
          <div className="portfolio-view-more">
            <Link className="rn-btn" href="/projects">
              View all projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
