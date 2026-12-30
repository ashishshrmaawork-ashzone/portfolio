import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import styles from "../services/services.module.css";
import { Budget } from "./budget";

export const metadata = pageMetadata({
  path: "/website-cost-calculator",
  title: "Free Website Cost Calculator in INR | Ashish Sharma",
  description: "Use your own quotes to calculate website design, development, hosting, domain and maintenance expenses in India for year one and beyond.",
});

export default function CalculatorPage() {
  return <main className={styles.page}>
    <Link href="/services">← Web development services</Link>
    <h1>Website cost calculator</h1>
    <p>Adjust the sliders to estimate your costs in rupees. Keep bundled items at zero. At the maximum, select Increase range for a larger budget.</p>
    <Budget />
    <h2>How to compare website quotes</h2>
    <p>Check whether the build includes content entry, testing and launch. For a store, add payment fees and shipping software separately. Ask for renewal prices before comparing the second year.</p>
    <Link href="/#contacts">Ask Ashish for a project quote →</Link>
  </main>;
}
