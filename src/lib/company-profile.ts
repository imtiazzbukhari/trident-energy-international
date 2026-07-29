import { getCmsCompany, getCmsContact, getCmsFooter } from "@/cms/public";
import { readDatabase } from "@/cms/store";
import { companyPages } from "@/data/page-defs/company";
import { industryPages } from "@/data/page-defs/industries";
import { productPages } from "@/data/page-defs/products";
import { servicePages } from "@/data/page-defs/services";
import { solutionPages } from "@/data/page-defs/solutions";
import { industryPartners } from "@/data/partners";
import {
  footerColumns,
  industries as sitemapIndustries,
  legalLinks,
} from "@/data/sitemap";
import {
  COMPANY_PROFILE_PDF_NAME,
  COMPANY_PROFILE_PDF_PATH,
} from "@/lib/company-profile-constants";
import { siteConfig } from "@/lib/site";
import type { PageDefinition } from "@/data/pages-types";

export { COMPANY_PROFILE_PDF_NAME, COMPANY_PROFILE_PDF_PATH };

export type ProfileCard = {
  title: string;
  description: string;
  image?: string;
  href?: string;
};

export type ProfileSection = {
  id: string;
  title: string;
  eyebrow?: string;
  lead?: string;
  body?: { title: string; paragraphs: string[] }[];
  cards?: ProfileCard[];
  image?: string;
  bullets?: string[];
};

export type CompanyProfileDocument = {
  generatedAt: string;
  brand: {
    name: string;
    shortName: string;
    logo: string;
    tagline: string;
    url: string;
  };
  cover: {
    title: string;
    subtitle: string;
    image: string;
  };
  toc: { id: string; label: string }[];
  sections: ProfileSection[];
  contact: {
    email: string;
    salesEmail: string;
    supportEmail: string;
    careersEmail: string;
    phone: string;
    salesPhone: string;
    supportPhone: string;
    address: string;
    hours: string;
    website: string;
  };
  footer: {
    tagline: string;
    copyright: string;
    columns: { title: string; links: { label: string; href: string }[] }[];
    legal: { label: string; href: string }[];
  };
  mission: string;
  vision: string;
  coreValues: string;
  partners: {
    name: string;
    shortName: string;
    logo: string;
    region: string;
    sector: string;
    summary: string;
  }[];
  projects: {
    title: string;
    description: string;
    client: string;
    location: string;
    year: string;
    outcome: string;
    image?: string;
  }[];
};

function pageSummary(
  page: PageDefinition,
  id: string,
  tocLabel: string
): { toc: { id: string; label: string }; section: ProfileSection } {
  return {
    toc: { id, label: tocLabel },
    section: {
      id,
      title: page.title,
      eyebrow: page.eyebrow,
      lead: page.description,
      image: page.image,
      body: page.body?.slice(0, 3).map((block) => ({
        title: block.title,
        paragraphs: block.paragraphs.slice(0, 2),
      })),
      cards: (page.portfolio || page.applications || [])
        .slice(0, 6)
        .map((item) => ({
          title: item.title,
          description: item.description,
          image: "image" in item ? item.image : undefined,
          href: "href" in item ? item.href : undefined,
        })),
    },
  };
}

function hubCards(
  page: PageDefinition
): ProfileCard[] {
  return (page.portfolio || []).slice(0, 8).map((item) => ({
    title: item.title,
    description: item.description,
    image: item.image,
    href: "href" in item ? item.href : undefined,
  }));
}

export async function getCompanyProfileDocument(): Promise<CompanyProfileDocument> {
  const [company, contact, footer, db] = await Promise.all([
    getCmsCompany(),
    getCmsContact(),
    getCmsFooter(),
    readDatabase(),
  ]);

  const about = companyPages.about;
  const careers = companyPages.careers;
  const industriesHub = industryPages.industries;
  const productsHub = productPages.products;
  const solutionsHub = solutionPages.solutions;
  const servicesHub = servicePages.services;

  const deepDives: {
    id: string;
    label: string;
    key: string;
  }[] = [
      {
        id: "renewable-energy",
        label: "Renewable Energy",
        key: "products/solar-energy",
      },
      {
        id: "critical-power",
        label: "Critical Power",
        key: "products/critical-power",
      },
      {
        id: "battery-storage",
        label: "Battery Energy Storage",
        key: "products/battery-energy-storage",
      },
      {
        id: "ups-systems",
        label: "UPS Systems",
        key: "products/ups-systems",
      },
      {
        id: "telecom-power",
        label: "Telecom Power",
        key: "products/telecom-power",
      },
    ];

  const toc: { id: string; label: string }[] = [
    { id: "about", label: "About" },
    { id: "company-overview", label: "Company Overview" },
    { id: "vision-mission", label: "Vision & Mission" },
    { id: "industries", label: "Industries" },
    { id: "products", label: "Products" },
    { id: "solutions", label: "Solutions" },
    { id: "services", label: "Services" },
    ...deepDives.map((d) => ({ id: d.id, label: d.label })),
    { id: "partners", label: "Partners" },
    { id: "projects", label: "Projects" },
    { id: "careers", label: "Careers" },
    { id: "contact", label: "Contact" },
  ];

  const industryCards =
    db.industries.filter((i) => i.status === "published").length > 0
      ? db.industries
          .filter((i) => i.status === "published")
          .slice(0, 8)
          .map((i) => ({
            title: i.title,
            description: i.description,
            image: i.image,
            href: i.href,
          }))
      : sitemapIndustries.map((i) => ({
          title: i.title,
          description: i.description,
          image: i.image,
          href: i.href,
        }));

  const projects = db.projects
    .filter((p) => p.status === "published")
    .slice(0, 8)
    .map((p) => ({
      title: p.title,
      description: p.description,
      client: p.client,
      location: p.location,
      year: p.year,
      outcome: p.outcome,
      image: p.image,
    }));

  const sections: ProfileSection[] = [
    {
      id: "about",
      title: about.title,
      eyebrow: about.eyebrow,
      lead: company.description || about.description,
      image: about.image,
      body: about.body?.slice(0, 3).map((b) => ({
        title: b.title,
        paragraphs: b.paragraphs.slice(0, 2),
      })),
      cards: hubCards(about).slice(0, 4),
    },
    {
      id: "company-overview",
      title: "Company overview",
      eyebrow: "Trident Energy International",
      lead:
        company.description ||
        siteConfig.description,
      image: "/images/company-building.png",
      bullets: [
        `Founded: ${company.foundedYear || "—"}`,
        `Brand: ${company.brandName || company.companyName}`,
        company.ceo ? `Leadership: ${company.ceo}` : "",
        company.legalCompanyName
          ? `Legal entity: ${company.legalCompanyName}`
          : "",
      ].filter(Boolean),
      cards: [
        {
          title: "Critical power",
          description:
            "UPS, distribution, and uptime architectures for facilities that cannot pause.",
          image: "/images/industry-ups.png",
        },
        {
          title: "Energy storage",
          description:
            "Battery platforms that firm renewables, cut peaks, and extend backup depth.",
          image: "/images/industry-bess.png",
        },
        {
          title: "Telecom & solar",
          description:
            "Network DC plants and industrial solar hybrids engineered as infrastructure.",
          image: "/images/industry-solar.png",
        },
      ],
    },
    {
      id: "vision-mission",
      title: "Vision & mission",
      eyebrow: "Purpose",
      cards: [
        {
          title: "Mission",
          description: company.mission,
        },
        {
          title: "Vision",
          description: company.vision,
        },
        {
          title: "Core values",
          description: company.coreValues,
        },
      ],
    },
    {
      id: "industries",
      title: industriesHub.title,
      eyebrow: industriesHub.eyebrow,
      lead: industriesHub.description,
      image: industriesHub.image,
      cards: industryCards,
    },
    {
      id: "products",
      title: productsHub.title,
      eyebrow: productsHub.eyebrow,
      lead: productsHub.description,
      image: productsHub.image,
      cards: hubCards(productsHub),
    },
    {
      id: "solutions",
      title: solutionsHub.title,
      eyebrow: solutionsHub.eyebrow,
      lead: solutionsHub.description,
      image: solutionsHub.image,
      cards: hubCards(solutionsHub),
    },
    {
      id: "services",
      title: servicesHub.title,
      eyebrow: servicesHub.eyebrow,
      lead: servicesHub.description,
      image: servicesHub.image,
      cards: hubCards(servicesHub),
    },
    ...deepDives.map((d) => {
      const page = (productPages as Record<string, PageDefinition>)[d.key];
      return pageSummary(page, d.id, d.label).section;
    }),
    {
      id: "partners",
      title: "Trusted by industry leaders",
      eyebrow: "Partners",
      lead: "Strategic relationships across energy, government, telecom, and municipal infrastructure.",
      cards: industryPartners.slice(0, 12).map((p) => ({
        title: p.name,
        description: p.summary,
        image: p.logo,
        href: `/partners/${p.slug}`,
      })),
    },
    {
      id: "projects",
      title: "Selected projects",
      eyebrow: "Delivery",
      lead:
        projects.length > 0
          ? "Representative programmes spanning critical power, storage, and renewable integration."
          : "Trident delivers engineered power programmes for data centres, telecom fleets, industrial campuses, and mission-critical facilities worldwide.",
      cards:
        projects.length > 0
          ? projects.map((p) => ({
              title: p.title,
              description: [p.client, p.location, p.year, p.outcome]
                .filter(Boolean)
                .join(" · "),
              image: p.image,
            }))
          : [
              {
                title: "Mission-critical power programmes",
                description:
                  "UPS and electrical architectures for facilities where interruption has outsized cost.",
                image: "/images/industry-datacenter.png",
              },
              {
                title: "Storage & hybrid energy",
                description:
                  "Behind-the-meter BESS and renewable firming integrated with live critical loads.",
                image: "/images/industry-bess.png",
              },
              {
                title: "Telecom power fleets",
                description:
                  "Repeatable DC plant packages for towers, edge sites, and core network facilities.",
                image: "/images/industry-telecom.png",
              },
            ],
    },
    {
      id: "careers",
      title: careers.title,
      eyebrow: careers.eyebrow,
      lead: careers.description,
      image: careers.image,
      body: careers.body?.slice(0, 2).map((b) => ({
        title: b.title,
        paragraphs: b.paragraphs.slice(0, 2),
      })),
      cards: hubCards(careers).slice(0, 4),
    },
    {
      id: "contact",
      title: "Contact Trident Energy International",
      eyebrow: "Get in touch",
      lead: "Speak with our engineering and commercial teams about UPS, storage, telecom power, solar, and lifecycle programmes.",
      image: "/images/contact-handshake.png",
    },
  ];

  return {
    generatedAt: new Date().toISOString(),
    brand: {
      name: company.companyName || siteConfig.name,
      shortName: company.brandName || siteConfig.shortName,
      logo: company.companyLogo || "/brand/logo.png",
      tagline: company.footerDescription || footer.tagline || "Engineered for uptime",
      url: siteConfig.url,
    },
    cover: {
      title: "Company Profile",
      subtitle: company.description || siteConfig.description,
      image: "/images/hero-datacenter.png",
    },
    toc,
    sections,
    contact: {
      email: contact.email || company.email || siteConfig.email,
      salesEmail: contact.salesEmail || company.salesEmail,
      supportEmail: contact.supportEmail || company.supportEmail,
      careersEmail: contact.careersEmail || company.careersEmail,
      phone: contact.phone || company.phone || siteConfig.phone,
      salesPhone: contact.salesPhone || company.salesPhone,
      supportPhone: contact.supportPhone || company.supportPhone,
      address:
        contact.headOfficeAddress ||
        contact.address ||
        company.headOfficeAddress ||
        "",
      hours: contact.hours || company.businessHours || "",
      website: siteConfig.url,
    },
    footer: {
      tagline: footer.tagline || company.footerDescription || "Engineered for uptime",
      copyright: footer.copyright || company.copyrightText || company.companyName,
      columns:
        footer.columns?.length > 0
          ? footer.columns.map((col) => ({
              title: col.title,
              links: col.links.map((l) => ({ label: l.label, href: l.href })),
            }))
          : footerColumns.map((col) => ({
              title: col.title,
              links: col.links.map((l) => ({ label: l.label, href: l.href })),
            })),
      legal:
        footer.legalLinks?.length > 0
          ? footer.legalLinks.map((l) => ({ label: l.label, href: l.href }))
          : legalLinks.map((l) => ({ label: l.label, href: l.href })),
    },
    mission: company.mission,
    vision: company.vision,
    coreValues: company.coreValues,
    partners: industryPartners.map((p) => ({
      name: p.name,
      shortName: p.shortName,
      logo: p.logo,
      region: p.region,
      sector: p.sector,
      summary: p.summary,
    })),
    projects,
  };
}
