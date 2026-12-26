import { site } from "@/lib/site-config";
import { services } from "@/data/services";
import { serviceSummaries } from "@/data/service-summaries";
import { posts } from "@/data/insights";
import { homepageContent as home } from "@/data/homepage-content";

export const agentPages = [
  ["Home", "/", "Company overview"],
  ["Services", "/services", "Software engineering practice areas"],
  ["Choosing a software service", "/services#choosing-a-service", "A decision guide for custom builds, integrations and automation"],
  ["Solutions", "/solutions", "Business technology solutions"],
  ["Industries", "/industries", "Industries served"],
  ["About", "/about", "Company and approach"],
  ["Release checks for this website", "/about#release-verification", "First-party example of how Aarysoft verifies a release"],
  ["Work", "/work", "Client websites, online stores and business systems, plus labelled demonstrations"],
  ["Insights", "/insights", "Technology articles"],
  ["Careers", "/careers", "Careers and recruitment"],
  ["Contact", "/contact", `Business enquiries available ${site.contact.enquiryHours}`],
  ["Privacy", "/privacy", "Privacy policy"],
  ["Terms", "/terms", "Terms of use"],
] as const;

export function agentServices() {
  return services.map(({ title, excerpt, slug }) => ({ title, description: excerpt, url: `${site.url}/services/${slug}` }));
}

export function companyInfo() {
  return {
    name: site.name,
    description: site.description,
    website: site.url,
    location: site.headquarters,
    contact: {
      email: site.contact.email,
      careersEmail: site.contact.careersEmail,
      phone: site.contact.phoneHref,
      whatsapp: site.contact.whatsappUrl,
      enquiryHours: site.contact.enquiryHours,
      page: `${site.url}/contact`,
    },
  };
}

export function homepageMarkdown() {
  const company = companyInfo();
  return [`# ${company.name} — Custom Software Development for Growing Businesses`, "", home.introduction,
    "", "[Discuss your project](https://aarysoft.com/contact)", "[Explore our work](https://aarysoft.com/work)",
    "", "## Company-reported figures", ...home.stats.slice(0, 3).map((item, i) => `- ${["Clients Served", "Projects Delivered", "Engineering Experts"][i]}: ${item.value}`),
    "Company-reported figures. [How we describe our work](https://aarysoft.com/about#editorial-approach).",
    "", `## ${home.headings.who}`, home.overview,
    "", `## ${home.headings.why}`, ...home.differentiators.map(item => `- **${item.title}:** ${item.description}`),
    "[About Aarysoft](https://aarysoft.com/about) · [How we verify a release](https://aarysoft.com/about#release-verification)",
    "", `## ${home.headings.technology}`, "Choose tools for the workflow, accessibility, operating constraints and the people who will maintain the application.",
    ...home.technology.map(group => `- **${group.category}:** ${group.summary} ${group.items.join(", ")}.`), "[Explore services and technology](https://aarysoft.com/services)",
    "", `## ${home.headings.services}`, ...home.services.map(item => `- [${item.title}](${site.url}/services/${item.slug}): ${item.description}`),
    "[Compare a custom build, an existing product and an integration](https://aarysoft.com/services#choosing-a-service)",
    "", `## ${home.headings.solutions}`, "Start with the records and decisions your team needs to connect. Configure an existing product where it fits; build or integrate where the workflow needs it.", ...home.solutions.map(item => `- **${item.title}:** ${item.description}`), "[Explore business solutions](https://aarysoft.com/solutions)",
    "", `## ${home.headings.industries}`, ...home.industries.map(item => `- **${item.name}:** ${item.description}`), "[Explore industry requirements](https://aarysoft.com/industries)",
    "", `## ${home.headings.work}`, "Selected client projects. Descriptions cover visible features or confirmed scope, not measured business results.", ...home.projects.map(item => `- [${item.title}](${item.url}): ${item.description}`), "[View all client work and labelled demonstrations](https://aarysoft.com/work)",
    "", `## ${home.headings.process}`, ...home.process.map((item, i) => `${i + 1}. **${item.title}:** ${item.description} ${item.detail}`), "[Discuss scope and acceptance checks](https://aarysoft.com/contact)",
    "", `## ${home.headings.ai}`, home.aiIntroduction, ...home.aiCapabilities.map(item => `- ${item}`), "[Read AI and automation planning guidance](https://aarysoft.com/services/ai-and-automation)",
    "", `## ${home.headings.faq}`, ...home.faqs.map(item => `- **${item.question}** ${item.answer}`),
    "", `## ${home.headings.release}`, "Public pages are tested as HTML, preview builds stay out of search, and the sitemap lists only approved pages. [See the release checks](https://aarysoft.com/about#release-verification).",
    "", `## ${home.headings.contact}`, "Tell us which workflow needs to change, who uses it and which systems are already involved. We can discuss the next discovery step and whether a custom build is appropriate.",
    "[Discuss your requirements](https://aarysoft.com/contact) · [Browse service guides](https://aarysoft.com/services)",
    "", "## Contact", `Location: ${company.location}`, `- Business: ${company.contact.email}`, `- Careers: ${company.contact.careersEmail}`, `- Phone: ${company.contact.phone}`, `- [WhatsApp](${company.contact.whatsapp})`,
    "", "## Key pages", ...agentPages.map(([name, path, description]) => `- [${name}](${site.url}${path}): ${description}`), ""].join("\n");
}

export function llmsText() {
  return [`# ${site.name}`, "", `> ${site.description}`, "", "## Key pages", ...agentPages.map(([name, path, description]) => `- [${name}](${site.url}${path}): ${description}`), "", "## Services", ...agentServices().map(s => `- [${s.title}](${s.url}): ${s.description}`), "", "## Guides", ...posts.map(post => `- [${post.seoTitle}](${site.url}/insights/${post.slug}): ${post.summary}`), "", "## Company facts", `- Location: ${site.contact.location}, Gujarat, India`, `- Building software since: ${site.founded}`, `- Remote delivery: ${site.internationalTeams.join(", ")}`, `- Enquiries: ${site.contact.email}, ${site.contact.phone}`, "", "## Machine-readable resources", `- [Homepage Markdown](${site.url}/index.md)`, `- [Full service and guide text](${site.url}/llms-full.txt): Service definitions, capabilities and FAQs, plus full guide text`, `- [MCP server card](${site.url}/.well-known/mcp/server-card.json)`, ""].join("\n");
}

const faqLines = (faqs: readonly { question: string; answer: string }[]) =>
  faqs.flatMap(faq => [`**${faq.question}**`, "", faq.answer, ""]);

/** Full quotable text of the services, guides and homepage FAQs, built from the page data. */
export function llmsFullText() {
  const company = companyInfo();
  return [
    `# ${company.name}`, "", `> ${company.description}`, "",
    "Company figures are company-reported, and demonstration projects on this website are labelled separately from client work.", "",
    "## Company and contact", "",
    `- Website: ${company.website}`, `- Location: ${site.contact.location}, Gujarat, India`,
    `- Business: ${company.contact.email}`, `- Careers: ${company.contact.careersEmail}`,
    `- Phone: ${site.contact.phone}`, `- WhatsApp: ${company.contact.whatsapp}`,
    `- Enquiry hours: ${company.contact.enquiryHours}`, `- Contact page: ${company.contact.page}`, "",
    ...services.flatMap(service => [
      `## Service: ${service.title}`, "", `URL: ${site.url}/services/${service.slug}`, "",
      serviceSummaries[service.slug]?.definition ?? service.excerpt, "",
      "### Capabilities", "", ...service.capabilities.map(item => `- **${item.title}:** ${item.description}`), "",
      "### Frequently asked questions", "", ...faqLines(service.faqs),
    ]),
    ...posts.flatMap(post => [
      `## Guide: ${post.title}`, "", `URL: ${site.url}/insights/${post.slug}`, `Updated: ${post.updated ?? post.date}`, "",
      post.summary, "",
      "### Key takeaways", "", ...post.takeaways.map(item => `- ${item}`), "",
      ...post.body.flatMap(block => [block.startsWith("## ") ? `#${block}` : block, ""]),
      "### Frequently asked questions", "", ...faqLines(post.faqs),
      "### References", "", ...post.references.map(item => `- [${item.label}](${item.href})`), "",
    ]),
    "## Frequently asked questions about Aarysoft", "", ...faqLines(home.faqs),
  ].join("\n");
}
