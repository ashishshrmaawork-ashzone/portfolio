export const services = [
  {
    slug: "wordpress-development", name: "WordPress development",
    summary: "Publish new pages, update services and manage enquiries without editing code.",
    scope: ["Map existing posts, categories and redirects before a migration.", "Build reusable blocks for service pages and landing pages.", "Test editor permissions, form delivery and backups before launch."],
    question: "Can I keep my existing blog?",
    answer: "Yes. Start with a content export and a list of current URLs. I check images and internal links on staging before switching the domain.",
    match: /wordpress|elementor/i,
  },
  {
    slug: "nextjs-development", name: "Next.js development",
    summary: "Build a React site that serves public pages quickly and keeps changing content connected to your CMS.",
    scope: ["Choose which pages to pre-render and which need fresh data.", "Connect CMS content and define what happens if the API is unavailable.", "Check page metadata, navigation and mobile load times."],
    question: "Can my team keep using WordPress?",
    answer: "Yes. WordPress can stay behind the scenes as the editor. Share the fields and plugins you rely on so I can check which features the API exposes.",
    match: /next\.?js|react|headless/i,
  },
  {
    slug: "php-development", name: "PHP development",
    summary: "Extend an existing PHP application with forms, dashboards and integrations that fit your workflow.",
    scope: ["Trace how a submission moves from the form to your database.", "Validate inputs and restrict actions by account role.", "Test duplicate submissions, failed requests and recovery."],
    question: "What do you need to review an existing application?",
    answer: "Send the framework version, hosting setup and a description of one workflow that needs attention. Keep passwords and customer data out of the enquiry.",
    match: /php|laravel|mysql/i,
  },
  {
    slug: "website-design", name: "Website design",
    summary: "Help visitors understand your offer, compare services and get in touch on a phone or desktop.",
    scope: ["Organise the navigation around the questions customers ask.", "Sketch a mobile layout for the homepage and key services.", "Review typography, keyboard navigation and enquiry forms."],
    question: "What if my copy is still being written?",
    answer: "Bring a service list and two or three real customer questions. Those are enough to plan the first page. Final copy and images can follow before launch.",
    match: /design|mobile|layout|landing page/i,
  },
  {
    slug: "website-maintenance", name: "Website maintenance",
    summary: "Keep a working website healthy with scheduled updates, backup checks and regular tests of critical pages.",
    scope: ["Inventory plugins, dependencies and hosting renewals.", "Check a backup can be restored before applying changes.", "Test contact forms and key navigation after each update."],
    question: "Can you maintain a site built by someone else?",
    answer: "Yes. A handover review identifies who manages the domain, hosting and code. We can then agree on a maintenance schedule and what needs a separate project.",
    match: /maintenance|backup|hosting|server/i,
  },
  {
    slug: "speed-optimization", name: "Website speed optimization",
    summary: "Find out why a page is slow on mobile and prioritise the changes visitors will notice.",
    scope: ["Measure a landing page and a representative detail page.", "Check the largest visible image, fonts and scripts that delay interaction.", "Repeat the same tests and document the difference."],
    question: "Which page should I send for a speed review?",
    answer: "Share the URL visitors usually land on and the device where you notice delays. A slow product gallery and a slow checkout often need different fixes.",
    match: /performance|speed|vitals|slow/i,
  },
  {
    slug: "seo", name: "Technical SEO",
    summary: "Investigate missing search results, duplicate URLs and indexing problems after a redesign or migration.",
    scope: ["Compare sitemap URLs with internal links and canonical tags.", "Review redirects, missing pages and indexing directives.", "Check the rendered titles, descriptions and structured data."],
    question: "Does a redesign need new URLs?",
    answer: "Keep useful URLs where possible. When a page moves, map the old address to its closest equivalent and update links and sitemap entries together.",
    match: /seo|search engine|indexing|canonical/i,
  },
  {
    slug: "ecommerce-development", name: "Ecommerce development",
    summary: "Plan an online shop around your catalogue, delivery rules and the way customers pay.",
    scope: ["Map product variants, stock levels and shipping zones.", "Connect checkout, order emails and payment status updates.", "Test successful, cancelled and interrupted payments before launch."],
    question: "Can we start with a small catalogue?",
    answer: "Yes. A sample product with its sizes, prices and shipping rules helps define the catalogue. Test it through checkout before importing the remaining products.",
    match: /ecommerce|e-commerce|shop|checkout|woocommerce/i,
  },
];

export function relatedService(text: string) {
  const matches = services.filter(service => service.match.test(text));
  return matches.at(-1) ?? services.find(service => service.slug === "website-design")!;
}
