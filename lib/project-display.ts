import type { PortfolioProject } from "./wordpress";

const aliases: [RegExp, string][] = [
  [/wordpress/i, "WordPress"], [/php/i, "PHP"], [/^(js|javascript.*)$/i, "JavaScript"],
  [/crm/i, "CRM integration"], [/^backend develop/i, "Backend development"],
  [/sql development/i, "SQL"], [/^api development/i, "API development"],
];
const priority = ["React", "Laravel", "WordPress", "PHP", "JavaScript", "SQL", "HTML", "CSS"];
export function tags(project: PortfolioProject) {
  const names = project.technologies.map(({ name }) =>
    aliases.find(([pattern]) => pattern.test(name))?.[1] ?? name.trim());
  const rank = (name: string) => priority.includes(name) ? priority.indexOf(name) : priority.length;
  return [...new Set(names.filter(Boolean))].sort((a,b) => rank(a) - rank(b));
}

// Editorial summaries drawn from the project descriptions and screenshots.
const briefs: Record<string, [string, string, string]> = {
  "partha-dental": ["Dental care", "Help patients find treatments and clinic information.", "The homepage pairs treatment highlights with shortcuts to clinics, appointments and enquiries."],
  "national-dental-care": ["Dental care", "Help patients compare dental treatments.", "Service navigation and a short enquiry form let patients move from reading about care to asking a question."],
  softart: ["Enterprise software", "Help businesses identify the right ERP services.", "The page introduces NetSuite, Oracle and Microsoft together, then breaks the offering into service areas."],
  "radiant-dental-care": ["Dental care", "Make treatments and clinic locations easy to find.", "The site groups dental solutions by treatment and keeps clinic search and appointment links in the header."],
  "firevolt-solar": ["Solar energy", "Introduce visitors to solar power and the company behind it.", "Solar installation photography leads into an overview of the provider and a contact option."],
  "game-acadmey": ["Education", "Help students find resources for their chosen exam.", "Featured exams, study materials and mock tests give students a starting point for preparation."],
  "shyam-advisory": ["Financial services", "Connect visitors interested in investment research with the advisory team.", "The homepage places an enquiry form alongside the introduction to research services."],
  "insight-opnion": ["Market research", "Explain the research options available to businesses.", "The site separates quantitative, qualitative and data processing services and introduces its global reach."],
  "jaypee-university": ["Education", "Support the university website with connected web services.", "The project combines a React frontend with Laravel, REST APIs and CRM integration."],
  "manya-dental": ["Dental care", "Introduce patients to the clinic and its services.", "The website brings treatment information and the clinic’s approach to patient care together."],
  "oracare-prime": ["Dental care", "Help patients request an appointment.", "An appointment enquiry form sits alongside information about the clinic and dental care."],
  "psri-best-hospital-in-delhi": ["Healthcare", "Help visitors explore hospital services and specialists.", "The site presents clinical services and specialist information through dedicated navigation."],
  zyva: ["Beauty & wellness", "Introduce the brand and its products.", "Product photography and short descriptions help visitors explore the range."],
};

export function brief(project: PortfolioProject) {
  const [category, goal, solution] = briefs[project.slug] ?? [];
  return { category: category || project.category || "Web development", goal, solution };
}

export function relatedProjects(project: PortfolioProject, projects: PortfolioProject[]) {
  const current = new Set(tags(project));
  const category = brief(project).category;
  const score = (item: PortfolioProject) =>
    (brief(item).category === category ? 10 : 0) + tags(item).filter(tag => current.has(tag)).length;
  return projects.filter(item => item.slug !== project.slug)
    .sort((a, b) => score(b) - score(a)).slice(0, 3);
}

export function httpUrl(value?: string) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}
