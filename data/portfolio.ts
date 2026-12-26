/**
 * Client portfolio.
 *
 * `features` describe what was visible on the public website on `checkedOn`,
 * or the scope the owner confirmed for a private system. They are not results.
 * Do not add technologies, modules, outcomes or client marketing claims here
 * without evidence. Projects awaiting confirmation are listed in Pending_Task.md.
 */
export const portfolioGroups = ["Websites", "E-commerce", "Business software"] as const;
export type PortfolioGroup = (typeof portfolioGroups)[number];

export type PortfolioProject = {
  slug: string;
  client: string;
  title: string;
  group: PortfolioGroup;
  category: string;
  summary: string;
  features: string[];
  /** Public website, checked on `checkedOn`. Private systems have none. */
  url?: string;
  checkedOn?: string;
  /** `concept` is a designed screen with sample data, never the delivered system. */
  image: "screenshot" | "concept";
  /** Present only where there is enough confirmed information for a page. */
  detail?: {
    metaTitle: string;
    description: string;
    need: string;
    contribution: string;
    delivered: { title: string; description: string }[];
    service: string;
  };
};

export const portfolio: PortfolioProject[] = [
  {
    slug: "vaegi-nutra",
    client: "Vaegi Nutra",
    title: "Manufacturing and Product Catalogue Website for Vaegi Nutra",
    group: "Websites",
    category: "Nutraceutical manufacturing",
    summary: "A business website that organises a wide product range by name and dosage format, explains the manufacturing service and gives buyers a direct enquiry route.",
    features: ["Product catalogue", "Dosage formats", "Product list download", "Business enquiries"],
    url: "https://vaeginutra.com/",
    checkedOn: "2026-12-26",
    image: "screenshot",
    detail: {
      metaTitle: "Vaegi Nutra Website: Manufacturing Catalogue",
      description: "How the Vaegi Nutra website, built by Aarysoft, presents a nutraceutical product range, dosage formats, manufacturing information and a business enquiry route.",
      need: "A contract manufacturer sells to distributors, importers and new brands rather than to individual shoppers. Those buyers need to see which products and dosage formats are available, understand how the manufacturing service works, and reach the right person to discuss an order.",
      contribution: "Aarysoft built this website for Vaegi Nutra.",
      delivered: [
        { title: "Product navigation", description: "Products are listed by name, with the dosage formats offered for each one, such as tablet, capsule or liquid." },
        { title: "Manufacturing information", description: "The home page explains the dosage formats, the production service and the steps from a first enquiry to export." },
        { title: "Downloadable product list", description: "Buyers can take the product list away and review it with their own team." },
        { title: "Business enquiry route", description: "Contact details and enquiry links are aimed at brands, importers and distributors." },
      ],
      service: "web-development",
    },
  },
  {
    slug: "vrinda-fabrics",
    client: "Vrinda Fabrics",
    title: "CRM & Inventory Management for Vrinda Fabrics",
    group: "Business software",
    category: "Textiles",
    summary: "A private business system covering customer relationship management and inventory management for a fabrics company.",
    features: ["CRM", "Inventory management"],
    image: "concept",
    detail: {
      metaTitle: "Vrinda Fabrics: CRM and Inventory System",
      description: "Aarysoft's CRM and inventory management project for Vrinda Fabrics: the confirmed scope, what each area covers and why the system itself is not shown.",
      need: "Vrinda Fabrics needed software for two connected parts of the business: its customers and its stock.",
      contribution: "Aarysoft developed the CRM and inventory management system for Vrinda Fabrics.",
      delivered: [
        { title: "Customer relationship management", description: "The CRM part of the scope covers the company's customer management." },
        { title: "Inventory management", description: "The inventory part of the scope covers the company's stock management." },
      ],
      service: "erp-and-crm",
    },
  },
  {
    slug: "92five-jewels",
    client: "92Five Jewels",
    title: "Silver Jewellery Storefront for 92Five Jewels",
    group: "E-commerce",
    category: "Jewellery",
    summary: "An online silver jewellery store where shoppers can browse by collection, budget, lifestyle or occasion.",
    features: ["Collections", "Shop by budget", "Shop by occasion", "Search and cart"],
    url: "https://92fivejewels.com/",
    checkedOn: "2026-12-26",
    image: "screenshot",
    detail: {
      metaTitle: "92Five Jewels: Silver Jewellery Online Store",
      description: "How the 92Five Jewels online store, built by Aarysoft, lets shoppers browse silver jewellery by collection, budget, lifestyle and occasion.",
      need: "Jewellery shoppers do not all start in the same place. Some know they want a ring or a pendant, some have a budget, and others are buying for a birthday, a wedding or everyday wear. The store has to give each of them a clear way in.",
      contribution: "Aarysoft built this online store for 92Five Jewels.",
      delivered: [
        { title: "Browse by collection", description: "Separate collections cover anklets, bracelets, earrings, mangalsutra, pendants, rings and sets." },
        { title: "Shop by budget", description: "Price-based entry points take shoppers straight to pieces under a chosen amount." },
        { title: "Shop by lifestyle and occasion", description: "Navigation groups pieces for everyday, office, party and wedding wear, and for gifting occasions." },
        { title: "Search, cart and account", description: "Shoppers can search the store, review their cart and reach their account from the header." },
      ],
      service: "web-development",
    },
  },
  {
    slug: "jackconstructions",
    client: "Jackconstructions",
    title: "Inventory & HR Management for Jackconstructions",
    group: "Business software",
    category: "Construction",
    summary: "A private business system bringing inventory management and human resource management into one project for a construction company.",
    features: ["Inventory management", "HRMS"],
    image: "concept",
    detail: {
      metaTitle: "Jackconstructions: Inventory and HR System",
      description: "Aarysoft's inventory management and HRMS project for Jackconstructions: the confirmed scope, what each area covers and why the system itself is not shown.",
      need: "Jackconstructions needed software for two parts of a construction business: its inventory and its people.",
      contribution: "Aarysoft developed the inventory management and HRMS solution for Jackconstructions.",
      delivered: [
        { title: "Inventory management", description: "The inventory part of the scope covers the company's stock management." },
        { title: "Human resource management", description: "The HRMS part of the scope covers the company's human resource management." },
      ],
      service: "erp-and-crm",
    },
  },
  {
    slug: "earthvya",
    client: "Earthvya",
    title: "Wellness Storefront for Earthvya",
    group: "E-commerce",
    category: "Wellness",
    summary: "An online supplements store with best sellers, category browsing, brand information and customer policies in one place.",
    features: ["Product catalogue", "Category browsing", "Cart", "Brand and policy pages"],
    url: "https://www.earthvya.in/",
    checkedOn: "2026-12-26",
    image: "screenshot",
    detail: {
      metaTitle: "Earthvya: Wellness Products Online Store",
      description: "How the Earthvya online store, built by Aarysoft, organises a supplements catalogue, category browsing, brand information and customer policies.",
      need: "People buying supplements online usually want to compare products, read about the brand and check delivery and return policies before they order. The store needs to answer those questions without sending them elsewhere.",
      contribution: "Aarysoft built this online store for Earthvya.",
      delivered: [
        { title: "Product catalogue", description: "Best sellers and the full product range are shown as product cards that lead to each item." },
        { title: "Category browsing", description: "Shoppers can start from the category that matches what they are looking for." },
        { title: "Cart and account", description: "The cart, search and login are available from the header." },
        { title: "Brand, help and policy pages", description: "The brand story, common questions, contact details and store policies are easy to find." },
      ],
      service: "web-development",
    },
  },
  {
    slug: "shaswat",
    client: "Shaswat",
    title: "Creative Studio Website for Shaswat",
    group: "Websites",
    category: "Creative services",
    summary: "A studio website presenting branding services, a portfolio, the working process and contact details.",
    features: ["Services", "Portfolio", "Process", "Contact"],
    url: "https://shaswat.in/",
    checkedOn: "2026-12-26",
    image: "screenshot",
  },
  {
    slug: "abdesign-jewellery",
    client: "ABDesign Jewellery",
    title: "Jewellery Retail Website for ABDesign",
    group: "E-commerce",
    category: "Jewellery",
    summary: "A jewellery store with browsing by type, polish and collection, plus new arrivals, search and a cart.",
    features: ["Category navigation", "New arrivals", "Search and cart", "FAQs"],
    url: "https://abdesignjewellery.com/",
    checkedOn: "2026-12-26",
    image: "screenshot",
  },
  {
    slug: "jasfira",
    client: "Jasfira",
    title: "Multi-store Brand Gateway for Jasfira",
    group: "Websites",
    category: "Fashion and jewellery",
    summary: "A landing page that asks visitors where they want to go and directs them to the garments or jewellery store.",
    features: ["Brand landing page", "Garments and jewellery routes"],
    url: "https://jasfira.com/",
    checkedOn: "2026-12-26",
    image: "screenshot",
  },
];

/** Shown on the homepage: two websites, two stores and two business systems. */
export const featuredPortfolio = portfolio.slice(0, 6);
export const portfolioImage = (slug: string) => `/work/portfolio/${slug}.webp`;
export const portfolioImageAlt = (project: PortfolioProject) => project.image === "screenshot"
  ? `Home page of the ${project.client} website`
  : `Concept screen with sample data for ${project.features.join(" and ")}`;
export const getPortfolioProject = (slug: string) => portfolio.find((project) => project.slug === slug && project.detail);
