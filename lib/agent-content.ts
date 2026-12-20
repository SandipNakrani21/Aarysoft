import { site } from "@/lib/site-config";
import { services } from "@/data/services";

export const agentPages = [
  ["Home", "/", "Company overview"],
  ["Services", "/services", "Software engineering practice areas"],
  ["Choosing a software service", "/services#choosing-a-service", "A decision guide for custom builds, integrations and automation"],
  ["Solutions", "/solutions", "Business technology solutions"],
  ["Industries", "/industries", "Industries served"],
  ["About", "/about", "Company and approach"],
  ["Release checks for this website", "/about#release-verification", "First-party example of how Aarysoft verifies a release"],
  ["Work", "/work", "Illustrative software platform demonstrations"],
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
  return [`# ${company.name}`, "", `> ${company.description}`, "", `Location: ${company.location}`, "", "## Services", ...agentServices().map(s => `- [${s.title}](${s.url}): ${s.description}`), "", "## Key pages", ...agentPages.map(([name, path, description]) => `- [${name}](${site.url}${path}): ${description}`), "", "## Contact", `- Business: ${company.contact.email}`, `- Careers: ${company.contact.careersEmail}`, `- Phone: ${company.contact.phone}`, `- [WhatsApp](${company.contact.whatsapp})`, ""].join("\n");
}

export function llmsText() {
  return [`# ${site.name}`, "", `> ${site.description}`, "", "## Key pages", ...agentPages.map(([name, path, description]) => `- [${name}](${site.url}${path}): ${description}`), "", "## Services", ...agentServices().map(s => `- [${s.title}](${s.url}): ${s.description}`), "", "## Machine-readable resources", `- [Homepage Markdown](${site.url}/index.md)`, `- [MCP server card](${site.url}/.well-known/mcp/server-card.json)`, ""].join("\n");
}
