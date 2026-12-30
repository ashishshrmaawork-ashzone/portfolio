import Link from "next/link";
import { ReviewCards } from "@/components/review-cards";
import styles from "@/components/reviews.module.css";
import { pageMetadata } from "@/lib/seo";
import { getTestimonials } from "@/lib/wordpress";

export const revalidate = 60;

export const metadata = pageMetadata({
  path: "/testimonials",
  title: "Client Testimonials | Ashish Sharma",
  description: "Read client feedback on working with Ashish Sharma, from planning and communication to website and application development.",
});

export default async function TestimonialsPage() {
  const reviews = await getTestimonials().catch(error => {
    console.error("WordPress testimonials unavailable", error);
    return null;
  });

  return (
    <main className={styles.archive}>
      <div className={styles.shell}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <span aria-current="page">Testimonials</span>
        </nav>
        <div className={styles.heading}>
          <span>Client testimonials</span>
          <h1>What clients <em>say</em></h1>
          <p>From the first conversation to launch, here’s how clients describe working with me.</p>
        </div>
        <ReviewCards initial={reviews} archive />
        <section className={styles.cta}>
          <h2>Have a project in mind?</h2>
          <div>
            <Link href="/projects">Explore my work</Link>
            <Link href="/#contacts">Start a project →</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
