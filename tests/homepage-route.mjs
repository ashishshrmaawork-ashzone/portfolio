import assert from "node:assert/strict";
import { pageMetadata, siteUrl } from "../lib/seo.ts";
import { calculateBudget } from "../lib/budget.ts";
import { articlePage, blogHref } from "../lib/blog-view.ts";
import { httpUrl, relatedProjects, tags } from "../lib/project-display.ts";
import { services, relatedService } from "../lib/services.ts";
import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const articles = Array.from({ length: 19 }, (_, id) => ({
  id, title: "Post " + id, category: id < 10 ? "Design" : "Planning", excerpt: "Mobile",
}));
for (const [count, expected] of [[0, 0], [9, 1], [10, 2], [18, 2], [19, 3]]) {
  const result = articlePage(articles.slice(0, count), "", "", "1");
  assert.equal(result.pages, expected);
  assert.equal(result.items.length, Math.min(count, 9));
}
assert.deepEqual(articlePage(articles, "", "", "3").items, articles.slice(18));
assert.deepEqual(articlePage(articles, "mobile", "Design", "2").items, [articles[9]]);
assert.equal(articlePage(articles, "missing", "", "1").total, 0);
assert.equal(blogHref(2, "web design", "UI & UX"), "/blog?q=web+design&category=UI+%26+UX&page=2");
const sample = { slug: "sample", category: "Health", technologies: [
  { name: "JS" }, { name: "Javascript" }, { name: "WordPress Development" },
] };
assert.deepEqual(tags(sample), ["WordPress", "JavaScript"]);
assert.equal(httpUrl("javascript:alert(1)"), null);
assert.equal(httpUrl("https://example.org"), "https://example.org/");
const peer = { ...sample, slug: "peer", technologies: [] };
const other = { ...sample, slug: "other", category: "Education" };
assert.deepEqual(relatedProjects(sample, [other, sample, peer]), [peer, other]);
assert.deepEqual(calculateBudget([30000, 2500, 1200, 250, 500]), { launch: 32500, recurring: 10200 });
assert.deepEqual(calculateBudget([0, 0, 0, 0, 0]), { launch: 0, recurring: 0 });
assert.equal(calculateBudget([-1, 0, 0, 0, 0]), null);
assert.equal(new Set(services.map(service => service.slug)).size, 8);
assert.equal(relatedService("WordPress speed optimization").slug, "speed-optimization");
assert.equal(relatedService("React Next.js").slug, "nextjs-development");
for (const path of ["/", "/blog", "/projects", "/resume", "/privacy-policy", "/terms-and-conditions"]) {
  const source = await readFile(new URL("app" + (path === "/" ? "" : path) + "/page.tsx", root), "utf8");
  assert.ok(source.includes('path: "' + path + '"'));
}
for (const section of ["blog", "projects"]) {
  const source = await readFile(new URL("app/" + section + "/[slug]/page.tsx", root), "utf8");
  assert.ok(source.includes("/" + section + "/$" + "{encodeURIComponent(slug)}"));
  const path = "/" + section + "/sample";
  const meta = pageMetadata({ path, title: "Sample", description: "Details", image: "/cover.jpg" });
  assert.equal(meta.alternates.canonical, siteUrl + path);
  assert.equal(meta.openGraph.url, siteUrl + path);
  assert.equal(meta.openGraph.siteName, "Ashish");
  assert.equal(meta.twitter.title, "Sample");
  assert.deepEqual(meta.twitter.images, [siteUrl + "/cover.jpg"]);
}
const homepage = await readFile(new URL("../components/homepage.tsx", import.meta.url), "utf8");
const homepageResume = homepage.match(/function ResumeSection\(\) \{[\s\S]*?\n\}/)?.[0];
assert.ok(homepageResume, "homepage resume section exists");
const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
assert.match(page, /title:\s*"Ashish Sharma \| Full Stack Developer & Web Solutions Expert"/);
assert.ok(page.includes('path: "/"'));
assert.match(page, /"@type": "WebSite",\s*name: "Ashish"/);
assert.match(page, /alternateName: \["Ashish Sharma"/);
assert.match(page, /publisher:\s*\{\s*"@type": "Person",\s*name: "Ashish Sharma"/);
assert.match(page, /dangerouslySetInnerHTML=\{\{ __html: JSON\.stringify\(websiteStructuredData\) \}\}/);
const styles = await readFile(new URL("../app/homepage.css", import.meta.url), "utf8");

for (const id of ["home", "features", "resume", "testimonial", "contacts", "quoteModal"]) {
  assert.match(homepage, new RegExp(`id="${id}"`), `homepage section ${id} is present`);
}
assert.match(homepage, /id="contact-form"/);
assert.match(homepage, /className="quote-form"/);
assert.match(homepage, /id="quote-captcha"/);
assert.match(homepage, /id="contact-captcha"[^>]*pattern="\[0-9\]\{4\}"/);
assert.match(homepage, /id="quote-captcha"[^>]*pattern="\[0-9\]\{4\}"/);
assert.doesNotMatch(homepage, /Solve the math problem|Solve this simple sum|Generate a new math/);
assert.match(homepage, /<select id="quote-service"[^>]*defaultValue=""/);
assert.doesNotMatch(homepage, /\sselected(?:\s|>)/);
assert.doesNotMatch(homepage, /â|ï¿½/, "homepage copy is valid UTF-8");
const chrome = await readFile(new URL("../components/site-chrome.tsx", import.meta.url), "utf8");
assert.doesNotMatch(homepage, /<Site(?:Header|Footer)\b|&nearr;/);
assert.equal(chrome.match(/<SiteHeader\b/g)?.length, 1);
assert.equal(chrome.match(/<SiteFooter\b/g)?.length, 1);
assert.doesNotMatch(chrome, /return children;/);
assert.match(homepage, /<HomepageScripts\s*\/>/);
assert.doesNotMatch(homepage, /dangerouslySetInnerHTML|homepageMarkup|String\.raw|<style\b/i);
const homePortfolio = await readFile(new URL("../components/home-portfolio-section.tsx", import.meta.url), "utf8");
const sharedHeader = await readFile(new URL("../components/site-header.tsx", import.meta.url), "utf8");
assert.ok(sharedHeader.includes('["/resume", "Resume", "nav_resume"]'));
assert.doesNotMatch(sharedHeader, /#resume/);
assert.match(homePortfolio, /await getProjects\(60\)/);
assert.doesNotMatch(homePortfolio, /useEffect|useState/);
assert.match(homePortfolio, /id="portfolio"/);
assert.match(homepage, /<HomePortfolioSection\s*\/>/);
assert.doesNotMatch(homepage, /lorem\s+ipsum|exampleModalCenter|Ut rhoncus vestibulum/i);
assert.doesNotMatch(homepage, /<PortfolioSection\s*\/>/);
assert.match(homePortfolio, /ProjectGallery projects=\{projects\.slice\(0, 6\)\}/);
assert.match(homePortfolio, /\{projects\.length > 0 && <ProjectGallery/);
assert.doesNotMatch(homePortfolio, /portfolio-01\.jpg|portfolio-02\.jpg|fallbackItems/);
const projectGallery = await readFile(new URL("../components/project-gallery.tsx", import.meta.url), "utf8");
const projectGalleryStyles = await readFile(new URL("../public/assets/css/project-gallery.css", import.meta.url), "utf8");
const nextConfig = await readFile(new URL("../next.config.ts", import.meta.url), "utf8");
const projectPage = await readFile(new URL("../app/projects/[slug]/page.tsx", import.meta.url), "utf8");
assert.match(projectGallery, /quality=\{90\}/);
assert.doesNotMatch(projectGalleryStyles, /project-gallery-image[^}]*filter:\s*blur|filter:\s*blur\(3px\)/);
assert.match(nextConfig, /qualities:\s*\[90\]/);
assert.match(projectPage, /getOriginalWordPressImageUrl/);
assert.match(projectPage, /quality=\{90\}/);
assert.match(projectPage, /\bpreload\b/);
const cronRoute = await readFile(new URL("../app/api/cron/publish-blog/route.ts", import.meta.url), "utf8");
const cronSchedule = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url), "utf8"));
assert.match(cronRoute, /isAuthorizedCronRequest/);
assert.match(cronRoute, /publishAutomaticBlogPost/);
assert.equal(cronSchedule.crons[0].path, "/api/cron/publish-blog");
assert.equal(cronSchedule.crons[0].schedule, "30 3 * * 1,4");
assert.match(page, /import "\.\/homepage\.css"/);
assert.match(page, /<Homepage\s*\/>/);
assert.doesNotMatch(page, /homepageMarkup/);
assert.doesNotMatch(styles, /<style\b|<\/style>/i);

const scriptsComponent = await readFile(new URL("../components/homepage-scripts.tsx", import.meta.url), "utf8");
const scriptsBlock = scriptsComponent.match(/const scripts = \[([\s\S]*?)\];/);
assert.ok(scriptsBlock, "homepage script manifest exists");
const scriptNames = [...scriptsBlock[1].matchAll(/"([^"]+\.js)"/g)].map((match) => match[1]);
assert.ok(scriptNames.length > 0, "homepage scripts are configured");
assert.ok(!scriptNames.includes("site-layout.js"), "React components render the shared homepage chrome");
for (const scriptName of scriptNames) {
  await access(join(fileURLToPath(new URL("../public/assets/js/", import.meta.url)), scriptName));
}

const contentScript = await readFile(new URL("../public/assets/js/dynamic-content.js", import.meta.url), "utf8");
const contactCaptcha = await readFile(new URL("../public/assets/js/homepage-captcha.js", import.meta.url), "utf8");
const quoteCaptcha = await readFile(new URL("../public/assets/js/portfolio-refresh.js", import.meta.url), "utf8");
assert.match(contactCaptcha, /Math\.floor\(1000 \+ Math\.random\(\) \* 9000\)/);
assert.match(contactCaptcha, /\\d\{4\}/);
assert.match(quoteCaptcha, /Math\.floor\(1000 \+ Math\.random\(\) \* 9000\)/);
assert.match(quoteCaptcha, /\\d\{4\}/);
assert.doesNotMatch(contactCaptcha + quoteCaptcha, /first \+ second|Solve the math|simple sum/);
assert.match(contentScript, /fetch\('\/api\/contact'/);
assert.match(contentScript, /request\('\/api\/portfolio\/' \+ name\)/);
assert.match(contentScript, /type: quote \? 'quote' : 'contact'/);
for (const collection of ["services", "projects", "workexperience", "education"]) {
  assert.ok(contentScript.includes(collection), `${collection} remains API-populated`);
}
assert.match(homepage, /await getTestimonials\(\)/, "homepage loads reviews from WordPress on the server");
assert.match(homepage, /<ReviewCards initial=\{items\}/);
assert.doesNotMatch(homepage, /google-reviews-list|owl-carousel/);
assert.ok(!scriptNames.includes("testimonial-slider.js"));
assert.doesNotMatch(contentScript, /localPreview/);

const config = await readFile(new URL("../next.config.ts", import.meta.url), "utf8");
assert.doesNotMatch(config, /rewrites\s*\(/, "homepage is no longer served by a static rewrite");
assert.match(config, /source: "\/terms-of-use", destination: "\/terms-and-conditions", permanent: true/);
assert.match(config, /X-Robots-Tag/);
const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");
assert.equal(layout.match(/<SiteChrome>\{children\}<\/SiteChrome>/g)?.length, 1);
assert.match(layout, /url: "\/favicon\.ico"/);
assert.match(layout, /publisher: "Ashish Sharma"/);
assert.doesNotMatch(layout, /canonical:/);
assert.match(layout, /url: "\/assets\/images\/favicon\.svg"/);
const favicon = await readFile(new URL("../public/favicon.ico", import.meta.url));
assert.equal(favicon.readUInt16LE(2), 1, "root favicon uses the ICO image format");
assert.equal(favicon.readUInt16LE(4), 1, "root favicon contains one icon");
const robots = await readFile(new URL("../app/robots.ts", import.meta.url), "utf8");
assert.match(robots, /allow:\s*"\/"/);
assert.match(config, /value: "noindex"/);
assert.match(robots, /sitemap\.xml/);
const sitemap = await readFile(new URL("../app/sitemap.ts", import.meta.url), "utf8");
assert.match(sitemap, /services\.map/);
assert.ok(sitemap.includes("/website-cost-calculator"));
const projectsPage = await readFile(new URL("../app/projects/page.tsx", import.meta.url), "utf8");
assert.match(sitemap, /getProjects/);
assert.match(sitemap, /getBlogPosts/);
assert.match(sitemap, /export const dynamic = "force-dynamic"/);
assert.match(projectsPage, /export const dynamic = "force-dynamic"/);
assert.match(sitemap, /\/privacy-policy/);
assert.match(sitemap, /\/terms-and-conditions/);
const footer = await readFile(new URL("../components/site-footer.tsx", import.meta.url), "utf8");
assert.match(footer, /href="\/privacy-policy">Privacy Policy/);
assert.match(footer, /href="\/terms-and-conditions">Terms &amp; Conditions/);
const privacy = await readFile(new URL("../app/privacy-policy/page.tsx", import.meta.url), "utf8");
const terms = await readFile(new URL("../app/terms-and-conditions/page.tsx", import.meta.url), "utf8");
assert.match(privacy, /title: "Privacy Policy \| Ashish Sharma"/);
assert.match(privacy, /WordPress contact service/);
assert.match(privacy, /ashishshrmaa@outlook\.com/);
assert.match(terms, /title: "Terms & Conditions \| Ashish Sharma"/);
assert.match(terms, /Enquiries and project agreements/);
const resumePage = await readFile(new URL("../app/resume/page.tsx", import.meta.url), "utf8");
const resumePrintButton = await readFile(new URL("../components/resume-print-button.tsx", import.meta.url), "utf8");
const resumeStyles = await readFile(new URL("../app/resume/resume.module.css", import.meta.url), "utf8");
const wordpress = await readFile(new URL("../lib/wordpress.ts", import.meta.url), "utf8");
assert.match(resumePage, /export const dynamic = "force-dynamic"/);
assert.match(resumePage, /getProjects\(\)/);
assert.match(resumePage, /getWorkExperience\(\)/);
assert.match(resumePage, /getEducation\(\)/);
assert.match(resumePage, /projects\.map\(/);
assert.match(resumePage, /experience\.map\(/);
assert.match(resumePage, /education\.map\(/);
assert.match(resumePrintButton, /window\.print\(\)/);
assert.match(resumePrintButton, /Download Resume \(PDF\)/);
assert.match(resumeStyles, /@media print/);
assert.match(resumeStyles, /:global\(\.site-header\)/);
assert.match(resumeStyles, /font-family: Georgia, "Times New Roman", serif/);
assert.match(resumeStyles, /:global\(body\.white-version\) \.resume h1/);
assert.doesNotMatch(resumeStyles, /Manrope|DM Mono/);
assert.match(resumeStyles, /font-size: 13\.5px/);
assert.match(resumeStyles, /break-after: avoid/);
assert.doesNotMatch(resumeStyles, /\.section,\s*\.entry,\s*\.project\s*\{\s*break-inside:\s*avoid/);
assert.match(wordpress, /PLACEHOLDER_RESUME_COPY/);
assert.match(homepage, /href="\/resume"[\s\S]*?Download resume/);
assert.match(homepage, /function ResumeSection/);
assert.match(homepageResume, /className="resume-cta-panel"/);
assert.match(homepageResume, /href="\/resume"/);
assert.match(homepageResume, /View and download full resume/);
assert.doesNotMatch(homepageResume, /getWorkExperience|getEducation|resume-preview-grid/);
assert.match(styles, /\.resume-cta-panel\s*\{/);
assert.match(styles, /\.resume-cta-link\s*\{/);
assert.doesNotMatch(homepageResume, /The education should be very|Maecenas finibus|Lorem Ipsum|Contrary to popular belief/i);
assert.match(footer, /href="\/resume">Download Resume/);
assert.match(sitemap, /\/resume/);
console.log("PASS React homepage, SEO metadata, resume download, and legal pages");
